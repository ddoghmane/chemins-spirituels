
import 'package:flutter/material.dart';

import '../services/auth_service.dart';
import '../services/favorites_service.dart';
import 'imam_detail_page.dart';
import 'invocation_detail_page.dart';

class FavoritesPage extends StatefulWidget {
  const FavoritesPage({super.key});

  @override
  State<FavoritesPage> createState() => _FavoritesPageState();
}

class _FavoritesPageState extends State<FavoritesPage> {
  static const Color gold = Color(0xFFE0C084);
  static const Color background = Color(0xFF101010);
  static const Color cardColor = Color(0xFF1E2A22);

  String selectedFilter = 'Tous';

  List<Map<String, dynamic>> favorites = [];
  final Set<String> suppressionsEnCours = {};

  bool loading = true;
  String? errorMessage;

  @override
  void initState() {
    super.initState();
    chargerFavoris();
  }

  Future<void> chargerFavoris() async {
    if (!mounted) return;

    setState(() {
      loading = true;
      errorMessage = null;
    });

    try {
      final connected = await AuthService.isLoggedIn();

      if (!mounted) return;

      if (!connected) {
        setState(() {
          favorites = [];
          loading = false;
          errorMessage =
              'Connecte-toi pour consulter tes favoris.';
        });
        return;
      }

      // Le backend renvoie désormais chaque favori avec son élément
      // associé dans la propriété "item".
      final loadedFavorites = await FavoritesService.getFavorites();

      if (!mounted) return;

      final parsedFavorites = loadedFavorites
          .whereType<Map>()
          .map((item) => Map<String, dynamic>.from(item))
          .where((item) {
            final type = item['type']?.toString();
            return type == 'imam' || type == 'invocation';
          })
          .toList();

      setState(() {
        favorites = parsedFavorites;
        loading = false;
      });
    } catch (e) {
      if (!mounted) return;

      setState(() {
        loading = false;
        errorMessage = e.toString().replaceFirst('Exception: ', '');
      });
    }
  }

  Map<String, dynamic>? extraireElement(
    Map<String, dynamic> favorite,
  ) {
    final item = favorite['item'];

    if (item is Map) {
      return Map<String, dynamic>.from(item);
    }

    return null;
  }

  String nomImamPourInvocation(
    Map<String, dynamic> invocation,
  ) {
    final candidats = [
      invocation['imam'],
      invocation['sheikh'],
      invocation['cheikh'],
      invocation['nom_sheikh'],
      invocation['nom_imam'],
    ];

    for (final candidat in candidats) {
      if (candidat is String && candidat.trim().isNotEmpty) {
        return candidat.trim();
      }

      if (candidat is Map) {
        final nom = candidat['nom'] ?? candidat['name'];

        if (nom != null && nom.toString().trim().isNotEmpty) {
          return nom.toString().trim();
        }
      }
    }

    return 'Cheikh non précisé';
  }

  List<Map<String, dynamic>> get favorisFiltres {
    return favorites.where((favorite) {
      final type = favorite['type']?.toString();

      if (selectedFilter == 'Cheikhs') {
        return type == 'imam';
      }

      if (selectedFilter == 'Invocations') {
        return type == 'invocation';
      }

      return type == 'imam' || type == 'invocation';
    }).toList();
  }

  Future<void> supprimerFavori(
    Map<String, dynamic> favorite,
  ) async {
    final favoriteId = favorite['_id']?.toString();

    if (favoriteId == null || favoriteId.isEmpty) {
      afficherMessage(
        'Identifiant du favori introuvable.',
        erreur: true,
      );
      return;
    }

    // Empêche les doubles clics et les requêtes simultanées.
    if (suppressionsEnCours.contains(favoriteId)) return;

    setState(() {
      suppressionsEnCours.add(favoriteId);
    });

    try {
      await FavoritesService.removeFavorite(favoriteId);

      if (!mounted) return;

      setState(() {
        favorites.removeWhere(
          (item) => item['_id']?.toString() == favoriteId,
        );
      });

      afficherMessage('Favori retiré avec succès.');
    } catch (e) {
      if (!mounted) return;

      afficherMessage(
        e.toString().replaceFirst('Exception: ', ''),
        erreur: true,
      );
    } finally {
      if (mounted) {
        setState(() {
          suppressionsEnCours.remove(favoriteId);
        });
      }
    }
  }

  void afficherMessage(
    String message, {
    bool erreur = false,
  }) {
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text(message),
        backgroundColor: erreur ? Colors.red.shade800 : null,
      ),
    );
  }

  void ouvrirFicheImam(String nom) {
    Navigator.push(
      context,
      MaterialPageRoute(
        builder: (_) => ImamDetailPage(imam: nom),
      ),
    );
  }

  void ouvrirInvocation(Map<String, dynamic> invocation) {
    Navigator.push(
      context,
      MaterialPageRoute(
        builder: (_) => InvocationDetailPage(invocation: invocation),
      ),
    );
  }

  Widget boutonSuppression(Map<String, dynamic> favorite) {
    final favoriteId = favorite['_id']?.toString() ?? '';
    final enCours = suppressionsEnCours.contains(favoriteId);

    return IconButton(
      tooltip: enCours
          ? 'Suppression en cours'
          : 'Retirer des favoris',
      onPressed: enCours ? null : () => supprimerFavori(favorite),
      icon: enCours
          ? const SizedBox(
              width: 22,
              height: 22,
              child: CircularProgressIndicator(
                strokeWidth: 2,
                color: gold,
              ),
            )
          : const Icon(
              Icons.star,
              color: gold,
              size: 28,
            ),
    );
  }

  Widget construireCarteImam(
    Map<String, dynamic> favorite,
    Map<String, dynamic>? imam,
  ) {
    final nom = imam?['nom']?.toString() ??
        imam?['name']?.toString() ??
        'Cheikh indisponible';

    final biographie = imam?['biographie']?.toString() ?? '';
    final pays = imam?['pays']?.toString() ?? '';

    return Card(
      color: cardColor,
      margin: const EdgeInsets.symmetric(
        horizontal: 16,
        vertical: 8,
      ),
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(18),
      ),
      clipBehavior: Clip.antiAlias,
      child: Material(
        color: Colors.transparent,
        child: InkWell(
          onTap: imam == null ? null : () => ouvrirFicheImam(nom),
          child: Padding(
            padding: const EdgeInsets.all(18),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    const Icon(
                      Icons.person,
                      color: gold,
                      size: 28,
                    ),
                    const SizedBox(width: 10),
                    Expanded(
                      child: Text(
                        nom,
                        style: const TextStyle(
                          color: gold,
                          fontSize: 20,
                          fontWeight: FontWeight.bold,
                        ),
                      ),
                    ),
                    boutonSuppression(favorite),
                  ],
                ),
                if (pays.isNotEmpty) ...[
                  const SizedBox(height: 8),
                  Text(
                    pays,
                    style: const TextStyle(color: Colors.white70),
                  ),
                ],
                if (biographie.isNotEmpty) ...[
                  const SizedBox(height: 12),
                  Text(
                    biographie,
                    maxLines: 5,
                    overflow: TextOverflow.ellipsis,
                    style: const TextStyle(
                      color: Colors.white,
                      height: 1.5,
                    ),
                  ),
                ],
                if (imam == null)
                  const Text(
                    'Cette fiche n’est plus disponible dans la collection.',
                    style: TextStyle(color: Colors.orangeAccent),
                  ),
              ],
            ),
          ),
        ),
      ),
    );
  }

  Widget construireCarteInvocation(
    Map<String, dynamic> favorite,
    Map<String, dynamic>? invocation,
  ) {
    final titre = invocation?['titre']?.toString() ?? 'Invocation';
    final arabe = invocation?['arabe']?.toString() ?? '';

    final phonetic = invocation?['phonetique']?.toString() ??
        invocation?['phonétique']?.toString() ??
        invocation?['phonetic']?.toString() ??
        '';

    final francais = invocation?['francais']?.toString() ??
        invocation?['traduction']?.toString() ??
        '';

    final imam = invocation == null
        ? 'Invocation indisponible'
        : nomImamPourInvocation(invocation);

    return Card(
      color: cardColor,
      margin: const EdgeInsets.symmetric(
        horizontal: 16,
        vertical: 8,
      ),
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(18),
      ),
      clipBehavior: Clip.antiAlias,
      child: Material(
        color: Colors.transparent,
        child: InkWell(
          onTap: invocation == null
              ? null
              : () => ouvrirInvocation(invocation),
          child: Padding(
            padding: const EdgeInsets.all(18),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                Row(
                  children: [
                    Expanded(
                      child: Text(
                        titre,
                        style: const TextStyle(
                          color: gold,
                          fontSize: 19,
                          fontWeight: FontWeight.bold,
                        ),
                      ),
                    ),
                    boutonSuppression(favorite),
                  ],
                ),
                if (arabe.isNotEmpty) ...[
                  const SizedBox(height: 12),
                  Text(
                    arabe,
                    textDirection: TextDirection.rtl,
                    textAlign: TextAlign.center,
                    style: const TextStyle(
                      color: Colors.white,
                      fontSize: 28,
                      height: 1.8,
                    ),
                  ),
                ],
                if (phonetic.isNotEmpty) ...[
                  const SizedBox(height: 12),
                  Text(
                    phonetic,
                    textAlign: TextAlign.center,
                    style: const TextStyle(
                      color: Colors.white70,
                      fontSize: 16,
                      fontStyle: FontStyle.italic,
                    ),
                  ),
                ],
                if (francais.isNotEmpty) ...[
                  const SizedBox(height: 12),
                  Text(
                    francais,
                    textAlign: TextAlign.center,
                    style: const TextStyle(
                      color: Colors.white,
                      fontSize: 16,
                      height: 1.5,
                    ),
                  ),
                ],
                const Divider(color: gold, height: 28),
                Row(
                  children: [
                    const Icon(
                      Icons.person_outline,
                      color: gold,
                      size: 19,
                    ),
                    const SizedBox(width: 8),
                    Expanded(
                      child: Text(
                        imam,
                        style: const TextStyle(color: Colors.white70),
                      ),
                    ),
                  ],
                ),
                if (invocation == null) ...[
                  const SizedBox(height: 10),
                  const Text(
                    'Cette invocation n’est plus disponible dans la collection.',
                    style: TextStyle(color: Colors.orangeAccent),
                  ),
                ],
                if (invocation != null) ...[
                  const SizedBox(height: 10),
                  const Text(
                    'Toucher pour consulter cette invocation.',
                    style: TextStyle(
                      color: Colors.white54,
                      fontSize: 12,
                    ),
                  ),
                ],
              ],
            ),
          ),
        ),
      ),
    );
  }

  Widget construireContenu() {
    if (loading) {
      return const Center(
        child: CircularProgressIndicator(color: gold),
      );
    }

    if (errorMessage != null) {
      return Center(
        child: Padding(
          padding: const EdgeInsets.all(24),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              const Icon(
                Icons.cloud_off,
                color: gold,
                size: 55,
              ),
              const SizedBox(height: 16),
              Text(
                errorMessage!,
                textAlign: TextAlign.center,
                style: const TextStyle(
                  color: Colors.white,
                  fontSize: 16,
                ),
              ),
              const SizedBox(height: 18),
              ElevatedButton.icon(
                onPressed: chargerFavoris,
                icon: const Icon(Icons.refresh),
                label: const Text('Réessayer'),
              ),
            ],
          ),
        ),
      );
    }

    final filtered = favorisFiltres;

    if (filtered.isEmpty) {
      return Center(
        child: Padding(
          padding: const EdgeInsets.all(24),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              const Icon(
                Icons.star_border,
                color: gold,
                size: 70,
              ),
              const SizedBox(height: 16),
              const Text(
                'Aucun favori pour le moment',
                style: TextStyle(
                  color: Colors.white,
                  fontSize: 19,
                  fontWeight: FontWeight.bold,
                ),
              ),
              const SizedBox(height: 8),
              Text(
                selectedFilter == 'Tous'
                    ? 'Ajoute des cheikhs ou des invocations avec les étoiles.'
                    : 'Aucun élément dans cette catégorie.',
                textAlign: TextAlign.center,
                style: const TextStyle(color: Colors.white70),
              ),
            ],
          ),
        ),
      );
    }

    return ListView.builder(
      physics: const AlwaysScrollableScrollPhysics(),
      padding: const EdgeInsets.only(bottom: 24),
      itemCount: filtered.length,
      itemBuilder: (context, index) {
        final favorite = filtered[index];
        final type = favorite['type']?.toString();
        final element = extraireElement(favorite);

        if (type == 'imam') {
          return construireCarteImam(favorite, element);
        }

        if (type == 'invocation') {
          return construireCarteInvocation(favorite, element);
        }

        return const SizedBox.shrink();
      },
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: background,
      appBar: AppBar(
        backgroundColor: background,
        foregroundColor: gold,
        centerTitle: true,
        title: const Text(
          'Mes favoris',
          style: TextStyle(
            color: gold,
            fontWeight: FontWeight.bold,
          ),
        ),
        actions: [
          IconButton(
            tooltip: 'Actualiser',
            onPressed: loading ? null : chargerFavoris,
            icon: const Icon(
              Icons.refresh,
              color: gold,
            ),
          ),
        ],
      ),
      body: Column(
        children: [
          Container(
            width: double.infinity,
            margin: const EdgeInsets.fromLTRB(16, 16, 16, 12),
            padding: const EdgeInsets.all(18),
            decoration: BoxDecoration(
              color: cardColor,
              borderRadius: BorderRadius.circular(16),
              border: Border.all(
                color: gold.withValues(alpha: 0.35),
              ),
            ),
            child: Row(
              children: [
                const Icon(
                  Icons.stars,
                  color: gold,
                  size: 30,
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: Text(
                    '${favorites.length} favori${favorites.length > 1 ? 's' : ''} enregistré${favorites.length > 1 ? 's' : ''}',
                    style: const TextStyle(
                      color: gold,
                      fontSize: 17,
                      fontWeight: FontWeight.bold,
                    ),
                  ),
                ),
              ],
            ),
          ),
          SizedBox(
            height: 48,
            child: ListView(
              scrollDirection: Axis.horizontal,
              padding: const EdgeInsets.symmetric(horizontal: 12),
              children: [
                'Tous',
                'Cheikhs',
                'Invocations',
              ].map((filter) {
                final selected = selectedFilter == filter;

                return Padding(
                  padding: const EdgeInsets.symmetric(horizontal: 4),
                  child: ChoiceChip(
                    label: Text(filter),
                    selected: selected,
                    selectedColor: gold,
                    backgroundColor: cardColor,
                    labelStyle: TextStyle(
                      color: selected ? background : Colors.white,
                      fontWeight: FontWeight.bold,
                    ),
                    onSelected: (_) {
                      setState(() {
                        selectedFilter = filter;
                      });
                    },
                  ),
                );
              }).toList(),
            ),
          ),
          const SizedBox(height: 10),
          Expanded(
            child: RefreshIndicator(
              color: gold,
              backgroundColor: cardColor,
              onRefresh: chargerFavoris,
              child: construireContenu(),
            ),
          ),
        ],
      ),
    );
  }
}
