import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;

import 'imam_detail_page.dart';
import 'auth_page.dart';
import '../services/api_config.dart';
import '../services/auth_service.dart';
import '../services/favorites_service.dart';

class ImamsPage extends StatefulWidget {
  const ImamsPage({super.key});

  @override
  State<ImamsPage> createState() => _ImamsPageState();
}

class _ImamsPageState extends State<ImamsPage> {
  List<dynamic> imams = [];
  bool loading = true;
  String? error;

  Map<String, String> favoriteIds = {};
  Set<String> favoritesEnCours = {};

  static const Color background = Color(0xFF0F1A14);
  static const Color cardColor = Color(0xFF1B2A20);
  static const Color cardLight = Color(0xFF24382A);
  static const Color gold = Color(0xFFE0C084);
  static const Color muted = Color(0xFFB5C2B8);

  @override
  void initState() {
    super.initState();
    chargerImams();
  }

  // Normalise les noms pour effectuer un classement alphabétique.
  // Les accents ne changent pas la position d'un nom dans le classement.
  String normaliserNomPourTri(String nom) {
    return nom
        .toLowerCase()
        .replaceAll('à', 'a')
        .replaceAll('â', 'a')
        .replaceAll('ä', 'a')
        .replaceAll('á', 'a')
        .replaceAll('ã', 'a')
        .replaceAll('ç', 'c')
        .replaceAll('é', 'e')
        .replaceAll('è', 'e')
        .replaceAll('ê', 'e')
        .replaceAll('ë', 'e')
        .replaceAll('î', 'i')
        .replaceAll('ï', 'i')
        .replaceAll('í', 'i')
        .replaceAll('ô', 'o')
        .replaceAll('ö', 'o')
        .replaceAll('ó', 'o')
        .replaceAll('ù', 'u')
        .replaceAll('û', 'u')
        .replaceAll('ü', 'u')
        .replaceAll('ú', 'u')
        .trim();
  }

  Future<void> chargerImams() async {
    if (!mounted) return;

    setState(() {
      loading = true;
      error = null;
    });

    try {
      final response = await http
          .get(Uri.parse(ApiConfig.imamsUrl))
          .timeout(const Duration(seconds: 10));

      if (response.statusCode != 200) {
        throw Exception('Erreur serveur : ${response.statusCode}');
      }

      final data = json.decode(response.body);

      if (data is! List) {
        throw Exception('Format de données invalide.');
      }

      // Copie et classement alphabétique des personnalités.
      final List<dynamic> imamsTries = List<dynamic>.from(data);

      imamsTries.sort((a, b) {
        final nomA = a is Map ? a['nom']?.toString() ?? '' : '';

        final nomB = b is Map ? b['nom']?.toString() ?? '' : '';

        return normaliserNomPourTri(nomA).compareTo(normaliserNomPourTri(nomB));
      });

      if (!mounted) return;

      setState(() {
        imams = imamsTries;
      });

      await chargerFavoris();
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

  Future<void> chargerFavoris() async {
    try {
      final connecte = await AuthService.isLoggedIn();

      if (!connecte) {
        if (!mounted) return;

        setState(() {
          favoriteIds.clear();
        });

        return;
      }

      final favoris = await FavoritesService.getFavorites();

      final Map<String, String> nouveauxFavoris = {};

      for (final favori in favoris) {
        if (favori['type'] == 'imam' &&
            favori['itemId'] != null &&
            favori['_id'] != null) {
          nouveauxFavoris[favori['itemId'].toString()] = favori['_id']
              .toString();
        }
      }

      if (!mounted) return;

      setState(() {
        favoriteIds = nouveauxFavoris;
      });
    } catch (e) {
      debugPrint('Erreur chargement favoris : $e');
    }
  }

  Future<void> basculerFavori(String imamId) async {
    if (favoritesEnCours.contains(imamId)) return;

    setState(() {
      favoritesEnCours.add(imamId);
    });

    try {
      var connecte = await AuthService.isLoggedIn();

      if (!mounted) return;

      if (!connecte) {
        final resultat = await Navigator.push<bool>(
          context,
          MaterialPageRoute(builder: (_) => const AuthPage()),
        );

        if (!mounted) return;

        if (resultat != true) return;

        connecte = await AuthService.isLoggedIn();

        if (!mounted) return;

        if (!connecte) return;

        await chargerFavoris();

        if (!mounted) return;
      }

      if (favoriteIds.containsKey(imamId)) {
        final favoriteId = favoriteIds[imamId]!;

        await FavoritesService.removeFavorite(favoriteId);

        if (!mounted) return;

        setState(() {
          favoriteIds.remove(imamId);
        });

        afficherMessage('Cheikh retiré des favoris');
      } else {
        final favori = await FavoritesService.addFavorite(
          type: 'imam',
          itemId: imamId,
        );

        if (!mounted) return;

        setState(() {
          favoriteIds[imamId] = favori['_id'].toString();
        });

        afficherMessage('Cheikh ajouté aux favoris ⭐');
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
          favoritesEnCours.remove(imamId);
        });
      }
    }
  }

  void afficherMessage(String message, {bool erreur = false}) {
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text(message),
        backgroundColor: erreur ? Colors.red.shade800 : cardLight,
        behavior: SnackBarBehavior.floating,
      ),
    );
  }

  Widget construireEntete() {
    return Padding(
      padding: const EdgeInsets.fromLTRB(20, 12, 20, 22),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Text(
            'Sagesse et transmission',
            style: TextStyle(
              color: gold,
              fontSize: 13,
              fontWeight: FontWeight.w600,
              letterSpacing: 1.2,
            ),
          ),
          const SizedBox(height: 8),
          const Text(
            'Les Maîtres Spirituels',
            style: TextStyle(
              color: Colors.white,
              fontSize: 27,
              fontWeight: FontWeight.bold,
              height: 1.2,
            ),
          ),
          const SizedBox(height: 10),
          Text(
            '${imams.length} personnalités à découvrir',
            style: const TextStyle(color: muted, fontSize: 14),
          ),
          const SizedBox(height: 18),
          Container(
            height: 1,
            decoration: BoxDecoration(
              gradient: LinearGradient(
                colors: [
                  Colors.transparent,
                  gold.withValues(alpha: 0.6),
                  Colors.transparent,
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget construireCarteImam(dynamic imam, int index) {
    final nom = imam['nom']?.toString() ?? 'Sans nom';
    final imamId = imam['_id']?.toString();

    final categorie =
        imam['categorie'] ??
        imam['doctrine'] ??
        imam['religion'] ??
        'Personnalité spirituelle';

    final estFavori = imamId != null && favoriteIds.containsKey(imamId);

    final enCours = imamId != null && favoritesEnCours.contains(imamId);

    return Container(
      margin: const EdgeInsets.symmetric(horizontal: 18, vertical: 7),
      decoration: BoxDecoration(
        color: cardColor,
        borderRadius: BorderRadius.circular(20),
        border: Border.all(color: gold.withValues(alpha: 0.22), width: 1),
        boxShadow: [
          BoxShadow(
            color: Colors.black.withValues(alpha: 0.16),
            blurRadius: 12,
            offset: const Offset(0, 5),
          ),
        ],
      ),
      child: Material(
        color: Colors.transparent,
        borderRadius: BorderRadius.circular(20),
        child: InkWell(
          borderRadius: BorderRadius.circular(20),
          onTap: () {
            Navigator.push(
              context,
              MaterialPageRoute(builder: (_) => ImamDetailPage(imam: nom)),
            );
          },
          child: Padding(
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 17),
            child: Row(
              children: [
                Container(
                  width: 50,
                  height: 50,
                  decoration: BoxDecoration(
                    color: gold.withValues(alpha: 0.10),
                    borderRadius: BorderRadius.circular(15),
                    border: Border.all(color: gold.withValues(alpha: 0.25)),
                  ),
                  child: const Icon(
                    Icons.menu_book_rounded,
                    color: gold,
                    size: 25,
                  ),
                ),
                const SizedBox(width: 14),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        nom,
                        maxLines: 2,
                        overflow: TextOverflow.ellipsis,
                        style: const TextStyle(
                          color: Colors.white,
                          fontSize: 17,
                          fontWeight: FontWeight.w600,
                          height: 1.3,
                        ),
                      ),
                      const SizedBox(height: 7),
                      Text(
                        categorie.toString(),
                        maxLines: 2,
                        overflow: TextOverflow.ellipsis,
                        style: const TextStyle(
                          color: muted,
                          fontSize: 13,
                          height: 1.3,
                        ),
                      ),
                      const SizedBox(height: 10),
                      const Row(
                        children: [
                          Text(
                            'Découvrir la biographie',
                            style: TextStyle(
                              color: gold,
                              fontSize: 12,
                              fontWeight: FontWeight.w500,
                            ),
                          ),
                          SizedBox(width: 5),
                          Icon(
                            Icons.arrow_forward_rounded,
                            color: gold,
                            size: 14,
                          ),
                        ],
                      ),
                    ],
                  ),
                ),
                const SizedBox(width: 5),
                IconButton(
                  tooltip: estFavori
                      ? 'Retirer des favoris'
                      : 'Ajouter aux favoris',
                  onPressed: imamId == null || enCours
                      ? null
                      : () => basculerFavori(imamId),
                  icon: enCours
                      ? const SizedBox(
                          width: 21,
                          height: 21,
                          child: CircularProgressIndicator(
                            strokeWidth: 2,
                            color: gold,
                          ),
                        )
                      : Icon(
                          estFavori
                              ? Icons.star_rounded
                              : Icons.star_border_rounded,
                          color: gold,
                          size: 27,
                        ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }

  Widget construireEtatErreur() {
    return Center(
      child: Padding(
        padding: const EdgeInsets.all(28),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            const Icon(Icons.cloud_off_rounded, color: gold, size: 48),
            const SizedBox(height: 18),
            const Text(
              'Impossible de charger les personnalités',
              textAlign: TextAlign.center,
              style: TextStyle(
                color: Colors.white,
                fontSize: 17,
                fontWeight: FontWeight.w600,
              ),
            ),
            const SizedBox(height: 10),
            Text(
              error ?? 'Une erreur est survenue.',
              textAlign: TextAlign.center,
              style: const TextStyle(color: muted, fontSize: 13),
            ),
            const SizedBox(height: 22),
            ElevatedButton.icon(
              onPressed: chargerImams,
              icon: const Icon(Icons.refresh),
              label: const Text('Réessayer'),
              style: ElevatedButton.styleFrom(
                backgroundColor: gold,
                foregroundColor: background,
                padding: const EdgeInsets.symmetric(
                  horizontal: 22,
                  vertical: 12,
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: background,
      appBar: AppBar(
        backgroundColor: background,
        elevation: 0,
        centerTitle: true,
        title: const Text(
          'Les Maîtres Spirituels',
          style: TextStyle(
            color: gold,
            fontSize: 19,
            fontWeight: FontWeight.bold,
          ),
        ),
        actions: [
          IconButton(
            tooltip: 'Actualiser',
            onPressed: loading ? null : chargerImams,
            icon: const Icon(Icons.refresh_rounded, color: gold),
          ),
        ],
      ),
      body: loading
          ? const Center(child: CircularProgressIndicator(color: gold))
          : error != null
          ? construireEtatErreur()
          : imams.isEmpty
          ? const Center(
              child: Text(
                'Aucune personnalité enregistrée',
                style: TextStyle(color: muted),
              ),
            )
          : ListView.builder(
              padding: const EdgeInsets.only(bottom: 25),
              itemCount: imams.length + 1,
              itemBuilder: (context, index) {
                if (index == 0) {
                  return construireEntete();
                }

                return construireCarteImam(imams[index - 1], index - 1);
              },
            ),
    );
  }
}
