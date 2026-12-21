import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;

import '../services/api_config.dart';
import 'invocation_detail_page.dart';

class InvocationsPage extends StatefulWidget {
  final String imam;

  const InvocationsPage({super.key, required this.imam});

  @override
  State<InvocationsPage> createState() => _InvocationsPageState();
}

class _InvocationsPageState extends State<InvocationsPage> {
  List<dynamic> invocations = [];
  bool loading = true;
  String? error;

  String categorieSelectionnee = 'Toutes les catégories';

  static const String toutesCategories = 'Toutes les catégories';

  static const Color gold = Color(0xFFE0C084);
  static const Color background = Color(0xFF101010);
  static const Color cardColor = Color(0xFF1B1B1B);

  String lireTexte(Map<String, dynamic> data, List<String> champs) {
    for (final champ in champs) {
      final value = data[champ];

      if (value != null) {
        final texte = value.toString().trim();

        if (texte.isNotEmpty) return texte;
      }
    }

    return '';
  }

  Map<String, dynamic> convertirInvocation(dynamic invocation) {
    if (invocation is Map) {
      return Map<String, dynamic>.from(invocation);
    }

    return {};
  }

  List<String> get categoriesDisponibles {
    final categories = invocations
        .whereType<Map>()
        .map((invocation) {
          return invocation['categorie']?.toString().trim() ?? '';
        })
        .where((categorie) => categorie.isNotEmpty)
        .toSet()
        .toList();

    categories.sort((a, b) => a.toLowerCase().compareTo(b.toLowerCase()));

    return [toutesCategories, ...categories];
  }

  List<dynamic> get invocationsFiltrees {
    if (categorieSelectionnee == toutesCategories) {
      return invocations;
    }

    return invocations.where((invocation) {
      if (invocation is! Map) return false;

      final categorie = invocation['categorie']?.toString().trim() ?? '';

      return categorie == categorieSelectionnee;
    }).toList();
  }

  @override
  void initState() {
    super.initState();
    fetchInvocations();
  }

  Future<void> fetchInvocations() async {
    if (!mounted) return;

    setState(() {
      loading = true;
      error = null;
    });

    try {
      final uri = Uri.parse(
        '${ApiConfig.invocationsUrl}/sheikh/${Uri.encodeComponent(widget.imam)}',
      );

      final response = await http.get(uri).timeout(const Duration(seconds: 15));

      if (response.statusCode != 200) {
        throw Exception('Erreur serveur : ${response.statusCode}');
      }

      final data = json.decode(response.body);

      if (data is! List) {
        throw Exception('Format de données invalide.');
      }

      if (!mounted) return;

      setState(() {
        invocations = data;

        if (!categoriesDisponibles.contains(categorieSelectionnee)) {
          categorieSelectionnee = toutesCategories;
        }
      });
    } catch (e) {
      if (!mounted) return;

      setState(() {
        error = e.toString().replaceFirst('Exception: ', '');
      });
    } finally {
      if (mounted) {
        setState(() {
          loading = false;
        });
      }
    }
  }

  void ouvrirDetail(Map<String, dynamic> invocation) {
    Navigator.push(
      context,
      MaterialPageRoute(
        builder: (_) => InvocationDetailPage(invocation: invocation),
      ),
    );
  }

  Widget construireMessage(String message) {
    return Center(
      child: Padding(
        padding: const EdgeInsets.all(24),
        child: Text(
          message,
          textAlign: TextAlign.center,
          style: const TextStyle(color: Colors.white70, fontSize: 18),
        ),
      ),
    );
  }

  Widget construireErreur() {
    return Center(
      child: Padding(
        padding: const EdgeInsets.all(24),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            const Icon(Icons.cloud_off, color: Colors.orangeAccent, size: 48),
            const SizedBox(height: 16),
            Text(
              error ?? 'Une erreur est survenue.',
              textAlign: TextAlign.center,
              style: const TextStyle(color: Colors.white70, fontSize: 16),
            ),
            const SizedBox(height: 20),
            ElevatedButton.icon(
              onPressed: fetchInvocations,
              icon: const Icon(Icons.refresh),
              label: const Text('Réessayer'),
              style: ElevatedButton.styleFrom(
                backgroundColor: gold,
                foregroundColor: background,
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget construireFiltre() {
    final categories = categoriesDisponibles;

    final valeurSelectionnee = categories.contains(categorieSelectionnee)
        ? categorieSelectionnee
        : toutesCategories;

    return Container(
      margin: const EdgeInsets.fromLTRB(12, 12, 12, 4),
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 6),
      decoration: BoxDecoration(
        color: cardColor,
        borderRadius: BorderRadius.circular(14),
        border: Border.all(color: gold.withValues(alpha: 0.3)),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Text(
            'Filtrer par catégorie',
            style: TextStyle(
              color: gold,
              fontSize: 14,
              fontWeight: FontWeight.bold,
            ),
          ),
          DropdownButtonHideUnderline(
            child: DropdownButton<String>(
              value: valeurSelectionnee,
              isExpanded: true,
              dropdownColor: cardColor,
              icon: const Icon(Icons.keyboard_arrow_down, color: gold),
              style: const TextStyle(color: Colors.white, fontSize: 15),
              items: categories.map((categorie) {
                return DropdownMenuItem<String>(
                  value: categorie,
                  child: Text(categorie),
                );
              }).toList(),
              onChanged: (nouvelleCategorie) {
                if (nouvelleCategorie == null) return;

                setState(() {
                  categorieSelectionnee = nouvelleCategorie;
                });
              },
            ),
          ),
          Text(
            '${invocationsFiltrees.length} invocation(s)',
            style: const TextStyle(color: Colors.white54, fontSize: 12),
          ),
        ],
      ),
    );
  }

  Widget construireCarte(dynamic inv) {
    final invocation = convertirInvocation(inv);

    if (invocation.isEmpty) {
      return const SizedBox.shrink();
    }

    final titre = lireTexte(invocation, ['titre']);
    final arabe = lireTexte(invocation, ['arabe']);
    final phonetique = lireTexte(invocation, [
      'phonetique',
      'phonétique',
      'phonetic',
    ]);
    final francais = lireTexte(invocation, ['francais', 'traduction']);
    final categorie = lireTexte(invocation, ['categorie']);
    final imam = lireTexte(invocation, ['imam']);

    return Card(
      color: cardColor,
      margin: const EdgeInsets.all(12),
      clipBehavior: Clip.antiAlias,
      child: InkWell(
        onTap: () => ouvrirDetail(invocation),
        child: Padding(
          padding: const EdgeInsets.all(16),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Expanded(
                    child: Text(
                      titre.isNotEmpty ? titre : 'Invocation',
                      style: const TextStyle(
                        color: gold,
                        fontSize: 20,
                        fontWeight: FontWeight.bold,
                      ),
                    ),
                  ),
                  const Icon(Icons.open_in_new, color: gold, size: 18),
                ],
              ),
              if (categorie.isNotEmpty) ...[
                const SizedBox(height: 10),
                Container(
                  padding: const EdgeInsets.symmetric(
                    horizontal: 12,
                    vertical: 6,
                  ),
                  decoration: BoxDecoration(
                    color: gold.withValues(alpha: 0.12),
                    borderRadius: BorderRadius.circular(20),
                    border: Border.all(color: gold.withValues(alpha: 0.35)),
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
              ],
              if (arabe.isNotEmpty) ...[
                const SizedBox(height: 18),
                Text(
                  arabe,
                  textAlign: TextAlign.right,
                  textDirection: TextDirection.rtl,
                  style: const TextStyle(
                    fontSize: 25,
                    height: 1.8,
                    color: Colors.white,
                  ),
                ),
              ],
              if (phonetique.isNotEmpty) ...[
                const SizedBox(height: 15),
                Text(
                  phonetique,
                  style: const TextStyle(
                    color: Colors.white70,
                    fontStyle: FontStyle.italic,
                    height: 1.5,
                  ),
                ),
              ],
              if (francais.isNotEmpty) ...[
                const SizedBox(height: 15),
                Text(
                  francais,
                  style: const TextStyle(color: Colors.white, height: 1.6),
                ),
              ],
              if (imam.isNotEmpty) ...[
                const SizedBox(height: 15),
                Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Icon(Icons.person_outline, color: gold, size: 17),
                    const SizedBox(width: 8),
                    Expanded(
                      child: Text(
                        'Personnalité associée : $imam',
                        style: const TextStyle(color: gold, fontSize: 12),
                      ),
                    ),
                  ],
                ),
              ],
              const SizedBox(height: 12),
              const Align(
                alignment: Alignment.centerRight,
                child: Text(
                  'Voir les détails',
                  style: TextStyle(
                    color: gold,
                    fontSize: 12,
                    fontWeight: FontWeight.w600,
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final listeFiltree = invocationsFiltrees;

    return Scaffold(
      backgroundColor: background,
      appBar: AppBar(
        backgroundColor: Colors.transparent,
        elevation: 0,
        centerTitle: true,
        title: Text(
          widget.imam,
          style: const TextStyle(
            color: gold,
            fontSize: 24,
            fontWeight: FontWeight.bold,
          ),
        ),
      ),
      body: loading
          ? const Center(child: CircularProgressIndicator(color: gold))
          : error != null
          ? construireErreur()
          : invocations.isEmpty
          ? construireMessage('Aucune invocation trouvée')
          : Column(
              children: [
                construireFiltre(),
                Expanded(
                  child: listeFiltree.isEmpty
                      ? construireMessage(
                          'Aucune invocation dans cette catégorie.',
                        )
                      : RefreshIndicator(
                          onRefresh: fetchInvocations,
                          color: gold,
                          child: ListView.builder(
                            physics: const AlwaysScrollableScrollPhysics(),
                            itemCount: listeFiltree.length,
                            itemBuilder: (context, index) {
                              return construireCarte(listeFiltree[index]);
                            },
                          ),
                        ),
                ),
              ],
            ),
    );
  }
}
