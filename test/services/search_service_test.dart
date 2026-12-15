import 'dart:async';
import 'dart:convert';

import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:mon_premier_flutter/services/search_service.dart';

class MockClient extends http.BaseClient {
  MockClient(this.handler);

  final FutureOr<http.Response> Function(http.BaseRequest request) handler;

  @override
  Future<http.StreamedResponse> send(http.BaseRequest request) async {
    final response = await handler(request);

    return http.StreamedResponse(
      Stream.value(utf8.encode(response.body)),
      response.statusCode,
      headers: {
        ...response.headers,
        'content-type': 'application/json; charset=utf-8',
      },
    );
  }
}

void main() {
  group('SearchService.search', () {
    test('retourne les résultats pour une recherche valide', () async {
      final client = MockClient((request) async {
        expect(request.url.queryParameters['q'], 'patience');

        return http.Response(
          jsonEncode({
            'query': 'patience',
            'total': 1,
            'imams': [
              {'nom': 'Imam test'},
            ],
            'invocations': [],
          }),
          200,
        );
      });

      addTearDown(client.close);

      final result = await SearchService.search(' patience ', client: client);

      expect(result['query'], 'patience');
      expect(result['total'], 1);
      expect(result['imams'], isNotEmpty);
    });

    test('refuse une recherche trop courte', () {
      expect(() => SearchService.search('a'), throwsException);
    });

    test('refuse une recherche de plus de 100 caractères', () {
      expect(() => SearchService.search('a' * 101), throwsException);
    });

    test('transmet le message du serveur en cas d’erreur HTTP', () async {
      final client = MockClient((request) async {
        return http.Response(
          jsonEncode({
            'message': 'La recherche ne peut pas dépasser 100 caractères.',
          }),
          400,
        );
      });

      addTearDown(client.close);

      expect(
        () => SearchService.search('patience', client: client),
        throwsA(
          isA<Exception>().having(
            (error) => error.toString(),
            'message',
            contains('La recherche ne peut pas dépasser 100 caractères.'),
          ),
        ),
      );
    });

    test('gère une réponse JSON invalide', () async {
      final client = MockClient((request) async {
        return http.Response('réponse invalide', 200);
      });

      addTearDown(client.close);

      expect(
        () => SearchService.search('patience', client: client),
        throwsException,
      );
    });

    test('refuse une réponse JSON qui n’est pas un objet', () async {
      final client = MockClient((request) async {
        return http.Response(jsonEncode(['résultat']), 200);
      });

      addTearDown(client.close);

      expect(
        () => SearchService.search('patience', client: client),
        throwsException,
      );
    });
  });
}
