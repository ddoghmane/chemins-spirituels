import 'dart:convert';

import 'package:http/http.dart' as http;

import 'api_config.dart';

class NamesOfAllahService {
  static const String genericError =
      'Impossible de récupérer les 99 noms d’Allah.';

  static Future<List<Map<String, dynamic>>> getNames({
    http.Client? client,
  }) async {
    final httpClient = client ?? http.Client();
    final shouldCloseClient = client == null;

    try {
      final response = await httpClient
          .get(Uri.parse(ApiConfig.namesOfAllahUrl))
          .timeout(const Duration(seconds: 15));

      dynamic decoded;

      try {
        decoded = jsonDecode(response.body);
      } on FormatException {
        throw Exception(genericError);
      }

      if (response.statusCode != 200) {
        final message = decoded is Map && decoded['message'] is String
            ? decoded['message'] as String
            : genericError;

        throw Exception(message);
      }

      if (decoded is! Map<String, dynamic> ||
          decoded['success'] != true ||
          decoded['data'] is! List) {
        throw Exception('Format des données reçu invalide.');
      }

      final rawNames = decoded['data'] as List;

      final names = rawNames
          .whereType<Map>()
          .map((item) => Map<String, dynamic>.from(item))
          .toList();

      names.sort((a, b) {
        final numberA = int.tryParse(a['numero'].toString()) ?? 0;
        final numberB = int.tryParse(b['numero'].toString()) ?? 0;
        return numberA.compareTo(numberB);
      });

      return names;
    } finally {
      if (shouldCloseClient) {
        httpClient.close();
      }
    }
  }
}
