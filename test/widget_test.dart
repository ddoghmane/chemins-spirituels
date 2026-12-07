import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';

import 'package:mon_premier_flutter/pages/recherche_page.dart';

http.Response reponseJson(Object corps, [int statut = 200]) {
  return http.Response(
    jsonEncode(corps),
    statut,
    headers: {'content-type': 'application/json; charset=utf-8'},
  );
}

/// Affiche la page, saisit un texte et lance la recherche.
/// Tous les appels HTTP sont interceptés par [serveur].
Future<void> rechercher(
  WidgetTester tester,
  String texte,
  Future<http.Response> Function(http.Request) serveur,
) async {
  await http.runWithClient(() async {
    await tester.pumpWidget(const MaterialApp(home: RecherchePage()));
    await tester.enterText(find.byType(TextField), texte);
    await tester.tap(find.text('Rechercher'));
    await tester.pumpAndSettle();
  }, () => MockClient(serveur));
}

void main() {
  testWidgets('refuse une recherche trop courte sans appeler le serveur',
      (tester) async {
    var appels = 0;

    await rechercher(tester, 'a', (requete) async {
      appels++;
      return reponseJson({});
    });

    expect(find.text('Saisis au moins 2 caractères.'), findsOneWidget);
    expect(appels, 0);
  });

  testWidgets('affiche les personnalités et les invocations', (tester) async {
    String? motCherche;

    await rechercher(tester, '  patience ', (requete) async {
      motCherche = requete.url.queryParameters['q'];
      return reponseJson({
        'imams': [
          {'nom': 'Personnalité test', 'idee_principale': 'La patience'},
        ],
        'invocations': [
          {'titre': 'Invocation test', 'francais': 'Texte de test'},
        ],
      });
    });

    expect(motCherche, 'patience');
    expect(find.text('2 résultat(s) trouvé(s)'), findsOneWidget);
    expect(find.text('Personnalité test'), findsOneWidget);
    expect(find.text('Invocation test'), findsOneWidget);
  });

  testWidgets('indique quand il n’y a aucun résultat', (tester) async {
    await rechercher(tester, 'inconnu', (requete) async {
      return reponseJson({'imams': [], 'invocations': []});
    });

    expect(
      find.text('Aucun résultat. Essaie un autre mot-clé.'),
      findsOneWidget,
    );
  });

  testWidgets('affiche le message d’erreur du serveur', (tester) async {
    await rechercher(tester, 'patience', (requete) async {
      return reponseJson({'message': 'Erreur de test'}, 500);
    });

    expect(find.text('Erreur de test'), findsOneWidget);
  });
}
