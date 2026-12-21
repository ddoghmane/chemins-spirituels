
import 'package:flutter/material.dart';

class InvocationDetailPage extends StatelessWidget {
  final Map<String, dynamic> invocation;

  const InvocationDetailPage({
    super.key,
    required this.invocation,
  });

  static const Color gold = Color(0xFFE0C084);
  static const Color background = Color(0xFF0F1A14);
  static const Color cardColor = Color(0xFF1E2A22);
  static const Color muted = Colors.white70;

  String lireTexte(List<String> champs) {
    for (final champ in champs) {
      final value = invocation[champ];

      if (value != null) {
        final texte = value.toString().trim();

        if (texte.isNotEmpty) {
          return texte;
        }
      }
    }

    return '';
  }

  Widget construireMetadonnee({
    required IconData icon,
    required String label,
    required String valeur,
  }) {
    if (valeur.trim().isEmpty) {
      return const SizedBox.shrink();
    }

    return Padding(
      padding: const EdgeInsets.only(bottom: 17),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Icon(icon, color: gold, size: 21),
          const SizedBox(width: 13),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  label,
                  style: const TextStyle(
                    color: gold,
                    fontSize: 12,
                    fontWeight: FontWeight.bold,
                    letterSpacing: 0.6,
                  ),
                ),
                const SizedBox(height: 5),
                Text(
                  valeur,
                  style: const TextStyle(
                    color: Colors.white,
                    fontSize: 14,
                    height: 1.5,
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget construireSection({
    required String titre,
    required Widget contenu,
  }) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 25),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Text(
            titre.toUpperCase(),
            textAlign: TextAlign.center,
            style: const TextStyle(
              color: gold,
              fontSize: 11,
              letterSpacing: 1.5,
              fontWeight: FontWeight.bold,
            ),
          ),
          const SizedBox(height: 13),
          contenu,
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final titre = lireTexte(['titre']);
    final categorie = lireTexte(['categorie']);
    final arabe = lireTexte(['arabe']);
    final phonetique = lireTexte([
      'phonetique',
      'phonétique',
      'phonetic',
    ]);
    final francais = lireTexte(['francais', 'traduction']);

    final religion = lireTexte(['religion']);
    final nature = lireTexte(['nature']);
    final origine = lireTexte(['origine']);
    final reference = lireTexte(['reference']);
    final imam = lireTexte(['imam']);

    final aucunTexte =
        arabe.isEmpty && phonetique.isEmpty && francais.isEmpty;

    return Scaffold(
      backgroundColor: background,
      appBar: AppBar(
        backgroundColor: background,
        elevation: 0,
        centerTitle: true,
        title: const Text(
          'Détail de l’invocation',
          style: TextStyle(
            color: Colors.white,
            fontWeight: FontWeight.bold,
          ),
        ),
      ),
      body: SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(20),
          child: Center(
            child: ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 600),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  if (titre.isNotEmpty)
                    Text(
                      titre,
                      textAlign: TextAlign.center,
                      style: const TextStyle(
                        color: gold,
                        fontSize: 24,
                        fontWeight: FontWeight.bold,
                        height: 1.4,
                      ),
                    )
                  else
                    const Text(
                      'Invocation',
                      textAlign: TextAlign.center,
                      style: TextStyle(
                        color: gold,
                        fontSize: 24,
                        fontWeight: FontWeight.bold,
                      ),
                    ),

                  if (categorie.isNotEmpty) ...[
                    const SizedBox(height: 12),
                    Center(
                      child: Container(
                        padding: const EdgeInsets.symmetric(
                          horizontal: 15,
                          vertical: 8,
                        ),
                        decoration: BoxDecoration(
                          color: gold.withValues(alpha: 0.12),
                          borderRadius: BorderRadius.circular(20),
                          border: Border.all(
                            color: gold.withValues(alpha: 0.35),
                          ),
                        ),
                        child: Text(
                          categorie,
                          style: const TextStyle(
                            color: gold,
                            fontSize: 12,
                            fontWeight: FontWeight.w600,
                          ),
                        ),
                      ),
                    ),
                  ],

                  const SizedBox(height: 30),

                  if (arabe.isNotEmpty)
                    construireSection(
                      titre: 'Texte original',
                      contenu: Container(
                        padding: const EdgeInsets.all(20),
                        decoration: BoxDecoration(
                          color: cardColor,
                          borderRadius: BorderRadius.circular(18),
                        ),
                        child: Text(
                          arabe,
                          textAlign: TextAlign.center,
                          textDirection: TextDirection.rtl,
                          style: const TextStyle(
                            color: Colors.white,
                            fontSize: 27,
                            height: 2,
                          ),
                        ),
                      ),
                    ),

                  if (phonetique.isNotEmpty)
                    construireSection(
                      titre: 'Phonétique',
                      contenu: Text(
                        phonetique,
                        textAlign: TextAlign.center,
                        style: const TextStyle(
                          color: gold,
                          fontSize: 17,
                          fontStyle: FontStyle.italic,
                          height: 1.7,
                        ),
                      ),
                    ),

                  if (francais.isNotEmpty)
                    construireSection(
                      titre: 'Signification',
                      contenu: Text(
                        francais,
                        textAlign: TextAlign.center,
                        style: const TextStyle(
                          color: Colors.white,
                          fontSize: 17,
                          height: 1.7,
                        ),
                      ),
                    ),

                  if (aucunTexte)
                    const Padding(
                      padding: EdgeInsets.symmetric(vertical: 20),
                      child: Text(
                        'Aucun texte disponible pour cette invocation.',
                        textAlign: TextAlign.center,
                        style: TextStyle(color: muted),
                      ),
                    ),

                  if (religion.isNotEmpty ||
                      nature.isNotEmpty ||
                      origine.isNotEmpty ||
                      reference.isNotEmpty ||
                      imam.isNotEmpty) ...[
                    const Divider(
                      color: Colors.white24,
                      height: 35,
                    ),
                    const Text(
                      'INFORMATIONS COMPLÉMENTAIRES',
                      style: TextStyle(
                        color: gold,
                        fontSize: 12,
                        fontWeight: FontWeight.bold,
                        letterSpacing: 1.3,
                      ),
                    ),
                    const SizedBox(height: 22),

                    construireMetadonnee(
                      icon: Icons.account_balance_outlined,
                      label: 'Religion',
                      valeur: religion,
                    ),
                    construireMetadonnee(
                      icon: Icons.info_outline_rounded,
                      label: 'Nature du texte',
                      valeur: nature,
                    ),
                    construireMetadonnee(
                      icon: Icons.history_edu_outlined,
                      label: 'Origine',
                      valeur: origine,
                    ),
                    construireMetadonnee(
                      icon: Icons.menu_book_outlined,
                      label: 'Référence',
                      valeur: reference,
                    ),
                    construireMetadonnee(
                      icon: Icons.person_outline_rounded,
                      label: 'Personnalité associée',
                      valeur: imam,
                    ),
                  ],

                  const SizedBox(height: 15),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }
}
