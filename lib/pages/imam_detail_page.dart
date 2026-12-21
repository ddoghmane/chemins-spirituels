import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;

import '../services/api_config.dart';
import '../services/auth_service.dart';
import '../services/favorites_service.dart';
import 'auth_page.dart';
import 'invocation_detail_page.dart';

class ImamDetailPage extends StatefulWidget {
  final String imam;

  const ImamDetailPage({super.key, required this.imam});

  @override
  State<ImamDetailPage> createState() => _ImamDetailPageState();
}

class _ImamDetailPageState extends State<ImamDetailPage> {
  Map<String, dynamic>? imamInfo;
  List<dynamic> invocations = [];

  String? imamFavoriteId;
  final Map<String, String> invocationFavoriteIds = {};
  final Set<String> favoritesEnCours = {};

  bool loading = true;
  String? erreurChargement;

  String categorieSelectionnee = 'Toutes les catégories';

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

    return ['Toutes les catégories', ...categories];
  }

  List<dynamic> get invocationsFiltrees {
    if (categorieSelectionnee == 'Toutes les catégories') {
      return invocations;
    }

    return invocations.where((invocation) {
      if (invocation is! Map) return false;

      return invocation['categorie']?.toString().trim() ==
          categorieSelectionnee;
    }).toList();
  }

  @override
  void initState() {
    super.initState();
    fetchData();
  }

  Future<void> fetchData() async {
    if (mounted) {
      setState(() {
        loading = true;
        erreurChargement = null;
      });
    }

    try {
      final responses = await Future.wait([
        http
            .get(
              Uri.parse(
                '${ApiConfig.imamsUrl}/${Uri.encodeComponent(widget.imam)}',
              ),
            )
            .timeout(const Duration(seconds: 15)),
        http
            .get(
              Uri.parse(
                '${ApiConfig.invocationsUrl}/sheikh/${Uri.encodeComponent(widget.imam)}',
              ),
            )
            .timeout(const Duration(seconds: 15)),
      ]);

      final imamRes = responses[0];
      final invocationsRes = responses[1];

      if (imamRes.statusCode != 200) {
        throw Exception(
          'Impossible de récupérer la fiche de cette personnalité.',
        );
      }

      if (invocationsRes.statusCode != 200) {
        throw Exception('Impossible de récupérer ses invocations.');
      }

      final imamData = jsonDecode(imamRes.body);
      final invocationsData = jsonDecode(invocationsRes.body);

      if (imamData is! Map) {
        throw const FormatException('Format de fiche invalide.');
      }

      if (invocationsData is! List) {
        throw const FormatException('Format des invocations invalide.');
      }

      final imam = Map<String, dynamic>.from(imamData);

      final listeInvocations = invocationsData.map((item) {
        if (item is! Map) {
          throw const FormatException('Invocation invalide.');
        }

        return Map<String, dynamic>.from(item);
      }).toList();

      if (!mounted) return;

      setState(() {
        imamInfo = imam;
        invocations = listeInvocations;
        categorieSelectionnee = 'Toutes les catégories';
        loading = false;
      });

      await chargerFavoris();
    } catch (e) {
      debugPrint('Erreur chargement fiche : $e');

      if (!mounted) return;

      setState(() {
        erreurChargement = e is FormatException
            ? 'Les données reçues sont invalides.'
            : e.toString().replaceFirst('Exception: ', '');

        loading = false;
      });
    }
  }

  Future<void> chargerFavoris() async {
    try {
      final connected = await AuthService.isLoggedIn();

      if (!mounted) return;

      if (!connected) {
        setState(() {
          imamFavoriteId = null;
          invocationFavoriteIds.clear();
        });
        return;
      }

      final favoris = await FavoritesService.getFavorites();

      if (!mounted) return;

      setState(() {
        imamFavoriteId = null;
        invocationFavoriteIds.clear();

        final imamId = imamInfo?['_id']?.toString();

        for (final favori in favoris) {
          final type = favori['type'];
          final itemId = favori['itemId']?.toString();
          final favoriteId = favori['_id']?.toString();

          if (itemId == null || favoriteId == null) continue;

          if (type == 'imam' && itemId == imamId) {
            imamFavoriteId = favoriteId;
          }

          if (type == 'invocation') {
            invocationFavoriteIds[itemId] = favoriteId;
          }
        }
      });
    } catch (e) {
      debugPrint('Erreur récupération favoris : $e');
    }
  }

  Future<bool> verifierConnexion() async {
    final connected = await AuthService.isLoggedIn();

    if (!mounted) return false;

    if (connected) return true;

    final result = await Navigator.push<bool>(
      context,
      MaterialPageRoute(builder: (_) => const AuthPage()),
    );

    if (!mounted || result != true) return false;

    return AuthService.isLoggedIn();
  }

  Future<void> basculerFavori({
    required String itemId,
    required String type,
  }) async {
    if (favoritesEnCours.contains(itemId)) return;

    setState(() {
      favoritesEnCours.add(itemId);
    });

    try {
      final connected = await verifierConnexion();

      if (!mounted || !connected) return;

      await chargerFavoris();

      if (!mounted) return;

      final favoriteId = type == 'imam'
          ? imamFavoriteId
          : invocationFavoriteIds[itemId];

      if (favoriteId != null) {
        await FavoritesService.removeFavorite(favoriteId);

        if (!mounted) return;

        setState(() {
          if (type == 'imam') {
            imamFavoriteId = null;
          } else {
            invocationFavoriteIds.remove(itemId);
          }
        });

        afficherMessage('Favori supprimé.');
      } else {
        final favori = await FavoritesService.addFavorite(
          type: type,
          itemId: itemId,
        );

        if (!mounted) return;

        setState(() {
          final id = favori['_id'].toString();

          if (type == 'imam') {
            imamFavoriteId = id;
          } else {
            invocationFavoriteIds[itemId] = id;
          }
        });

        afficherMessage('Ajouté aux favoris ⭐');
      }
    } catch (e) {
      if (!mounted) return;

      afficherMessage(
        e.toString().replaceFirst('Exception: ', ''),
        erreur: true,
      );

      await chargerFavoris();
    } finally {
      if (mounted) {
        setState(() {
          favoritesEnCours.remove(itemId);
        });
      }
    }
  }

  void afficherMessage(String message, {bool erreur = false}) {
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text(message),
        backgroundColor: erreur ? Colors.red.shade800 : null,
      ),
    );
  }

  Widget boutonFavori({
    required String itemId,
    required bool estFavori,
    required String type,
  }) {
    final enCours = favoritesEnCours.contains(itemId);

    return IconButton(
      tooltip: estFavori ? 'Retirer des favoris' : 'Ajouter aux favoris',
      onPressed: enCours
          ? null
          : () => basculerFavori(itemId: itemId, type: type),
      icon: enCours
          ? const SizedBox(
              width: 22,
              height: 22,
              child: CircularProgressIndicator(strokeWidth: 2, color: gold),
            )
          : Icon(
              estFavori ? Icons.star : Icons.star_border,
              color: gold,
              size: 29,
            ),
    );
  }

  Widget infoTile(String titre, String valeur) {
    if (valeur.trim().isEmpty) {
      return const SizedBox.shrink();
    }

    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 4),
      child: RichText(
        text: TextSpan(
          children: [
            TextSpan(
              text: '$titre : ',
              style: const TextStyle(
                color: gold,
                fontWeight: FontWeight.bold,
                fontSize: 16,
              ),
            ),
            TextSpan(
              text: valeur,
              style: const TextStyle(color: Colors.white, fontSize: 16),
            ),
          ],
        ),
      ),
    );
  }

  void ouvrirDetailInvocation(Map<String, dynamic> invocation) {
    Navigator.push(
      context,
      MaterialPageRoute(
        builder: (_) => InvocationDetailPage(invocation: invocation),
      ),
    );
  }

  Widget construireFiltre() {
    final categories = categoriesDisponibles;

    return Container(
      margin: const EdgeInsets.fromLTRB(16, 8, 16, 12),
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 10),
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
              value: categories.contains(categorieSelectionnee)
                  ? categorieSelectionnee
                  : 'Toutes les catégories',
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

  Widget carteInvocation(dynamic inv) {
    if (inv is! Map) return const SizedBox.shrink();

    final invocation = Map<String, dynamic>.from(inv);

    final invocationId = invocation['_id']?.toString();
    final titre = lireTexte(invocation, ['titre']);
    final categorie = lireTexte(invocation, ['categorie']);
    final arabe = lireTexte(invocation, ['arabe']);
    final phonetique = lireTexte(invocation, [
      'phonetique',
      'phonétique',
      'phonetic',
    ]);
    final francais = lireTexte(invocation, ['francais', 'traduction']);
    final religion = lireTexte(invocation, ['religion']);
    final nature = lireTexte(invocation, ['nature']);
    final origine = lireTexte(invocation, ['origine']);
    final reference = lireTexte(invocation, ['reference']);

    final estFavori =
        invocationId != null && invocationFavoriteIds.containsKey(invocationId);

    return Card(
      color: cardColor,
      margin: const EdgeInsets.symmetric(horizontal: 16, vertical: 10),
      clipBehavior: Clip.antiAlias,
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
      child: Material(
        color: Colors.transparent,
        child: InkWell(
          onTap: () => ouvrirDetailInvocation(invocation),
          child: Padding(
            padding: const EdgeInsets.all(20),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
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
                    if (invocationId != null)
                      boutonFavori(
                        itemId: invocationId,
                        estFavori: estFavori,
                        type: 'invocation',
                      ),
                  ],
                ),
                if (categorie.isNotEmpty) ...[
                  const SizedBox(height: 8),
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
                  const SizedBox(height: 15),
                  Text(
                    arabe,
                    textDirection: TextDirection.rtl,
                    textAlign: TextAlign.right,
                    style: const TextStyle(
                      color: Colors.white,
                      fontSize: 28,
                      height: 1.8,
                    ),
                  ),
                ],
                if (phonetique.isNotEmpty) ...[
                  const Divider(color: gold),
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
                  const SizedBox(height: 12),
                  Text(
                    francais,
                    style: const TextStyle(
                      color: Colors.white,
                      fontSize: 16,
                      height: 1.6,
                    ),
                  ),
                ],
                if (religion.isNotEmpty ||
                    nature.isNotEmpty ||
                    origine.isNotEmpty ||
                    reference.isNotEmpty) ...[
                  const Divider(color: Colors.white24, height: 30),
                  infoTile('Religion', religion),
                  infoTile('Nature du texte', nature),
                  infoTile('Origine', origine),
                  infoTile('Référence', reference),
                ],
                const SizedBox(height: 12),
                const Align(
                  alignment: Alignment.centerRight,
                  child: Row(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      Text(
                        'Voir les détails',
                        style: TextStyle(
                          color: gold,
                          fontSize: 12,
                          fontWeight: FontWeight.w600,
                        ),
                      ),
                      SizedBox(width: 6),
                      Icon(Icons.arrow_forward_rounded, color: gold, size: 16),
                    ],
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }

  Widget construireMessageErreur() {
    return Center(
      child: Padding(
        padding: const EdgeInsets.all(24),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            const Icon(Icons.error_outline, color: gold, size: 55),
            const SizedBox(height: 16),
            Text(
              erreurChargement ?? 'Une erreur est survenue.',
              textAlign: TextAlign.center,
              style: const TextStyle(color: Colors.white, fontSize: 16),
            ),
            const SizedBox(height: 20),
            ElevatedButton.icon(
              onPressed: fetchData,
              icon: const Icon(Icons.refresh),
              label: const Text('Réessayer'),
              style: ElevatedButton.styleFrom(
                foregroundColor: background,
                backgroundColor: gold,
              ),
            ),
          ],
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final imamId = imamInfo?['_id']?.toString();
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
        actions: [
          if (imamId != null)
            boutonFavori(
              itemId: imamId,
              estFavori: imamFavoriteId != null,
              type: 'imam',
            ),
        ],
      ),
      body: loading
          ? const Center(child: CircularProgressIndicator(color: gold))
          : erreurChargement != null
          ? construireMessageErreur()
          : SingleChildScrollView(
              child: Column(
                children: [
                  if (imamInfo != null)
                    Card(
                      color: cardColor,
                      margin: const EdgeInsets.all(16),
                      shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(20),
                      ),
                      child: Padding(
                        padding: const EdgeInsets.all(20),
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(
                              lireTexte(imamInfo!, ['nom']),
                              style: const TextStyle(
                                color: gold,
                                fontSize: 26,
                                fontWeight: FontWeight.bold,
                              ),
                            ),
                            const SizedBox(height: 15),
                            infoTile(
                              'Surnom',
                              lireTexte(imamInfo!, ['surnom']),
                            ),
                            infoTile(
                              'Naissance',
                              lireTexte(imamInfo!, ['naissance']),
                            ),
                            infoTile('Décès', lireTexte(imamInfo!, ['deces'])),
                            infoTile('Pays', lireTexte(imamInfo!, ['pays'])),
                            infoTile(
                              'Religion',
                              lireTexte(imamInfo!, ['religion']),
                            ),
                            infoTile(
                              'Doctrine',
                              lireTexte(imamInfo!, ['doctrine']),
                            ),
                            infoTile(
                              'Idée principale',
                              lireTexte(imamInfo!, ['idee_principale']),
                            ),
                            infoTile(
                              'Œuvre majeure',
                              lireTexte(imamInfo!, ['oeuvre_majeure']),
                            ),
                            finalBiographie(imamInfo!),
                          ],
                        ),
                      ),
                    ),
                  const Padding(
                    padding: EdgeInsets.symmetric(vertical: 10),
                    child: Text(
                      'Invocations',
                      style: TextStyle(
                        color: gold,
                        fontSize: 26,
                        fontWeight: FontWeight.bold,
                      ),
                    ),
                  ),
                  if (invocations.isNotEmpty) construireFiltre(),
                  if (invocations.isEmpty)
                    const Padding(
                      padding: EdgeInsets.all(24),
                      child: Text(
                        'Aucune invocation enregistrée.',
                        style: TextStyle(color: Colors.white70),
                      ),
                    )
                  else if (listeFiltree.isEmpty)
                    const Padding(
                      padding: EdgeInsets.all(24),
                      child: Text(
                        'Aucune invocation dans cette catégorie.',
                        style: TextStyle(color: Colors.white70),
                      ),
                    )
                  else
                    ...listeFiltree.map(carteInvocation),
                  const SizedBox(height: 25),
                ],
              ),
            ),
    );
  }

  Widget finalBiographie(Map<String, dynamic> imam) {
    final biographie = lireTexte(imam, ['biographie']);

    if (biographie.isEmpty) {
      return const SizedBox.shrink();
    }

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const SizedBox(height: 20),
        const Text(
          'Biographie',
          style: TextStyle(
            color: gold,
            fontSize: 22,
            fontWeight: FontWeight.bold,
          ),
        ),
        const SizedBox(height: 12),
        Text(
          biographie,
          style: const TextStyle(
            color: Colors.white,
            fontSize: 16,
            height: 1.6,
          ),
        ),
      ],
    );
  }
}
