import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;

import '../services/api_config.dart';
import '../services/auth_service.dart';
import '../services/favorites_service.dart';
import 'auth_page.dart';

class InvocationDuJourPage extends StatefulWidget {
  const InvocationDuJourPage({super.key});

  @override
  State<InvocationDuJourPage> createState() => _InvocationDuJourPageState();
}

class _InvocationDuJourPageState extends State<InvocationDuJourPage> {
  static const Color background = Color(0xFF0F1A14);
  static const Color card = Color(0xFF1E2A22);
  static const Color gold = Color(0xFFE0C084);

  Map<String, dynamic>? invocation;
  String? date;
  String? favoriteId;
  String? errorMessage;

  bool loading = true;
  bool savingFavorite = false;

  @override
  void initState() {
    super.initState();
    chargerInvocation();
  }

  Future<void> chargerInvocation() async {
    setState(() {
      loading = true;
      errorMessage = null;
    });

    try {
      final response = await http
          .get(Uri.parse(ApiConfig.invocationDuJourUrl))
          .timeout(const Duration(seconds: 15));

      final data = jsonDecode(response.body);

      if (response.statusCode != 200) {
        throw Exception(
          data['message'] ?? 'Impossible de charger l’invocation.',
        );
      }

      if (!mounted) return;

      setState(() {
        invocation = Map<String, dynamic>.from(data['invocation']);
        date = data['date']?.toString();
      });

      await actualiserEtatFavori();
    } catch (error) {
      if (!mounted) return;

      setState(() {
        errorMessage = error.toString().replaceFirst('Exception: ', '');
      });
    } finally {
      if (mounted) {
        setState(() {
          loading = false;
        });
      }
    }
  }

  Future<void> actualiserEtatFavori() async {
    if (invocation == null) return;

    try {
      final loggedIn = await AuthService.isLoggedIn();

      if (!loggedIn) {
        if (mounted) {
          setState(() => favoriteId = null);
        }
        return;
      }

      final favorites = await FavoritesService.getFavorites();

      final matching = favorites.where((favorite) {
        return favorite['type'] == 'invocation' &&
            favorite['itemId'].toString() ==
                invocation!['_id'].toString();
      }).toList();

      if (!mounted) return;

      setState(() {
        favoriteId =
            matching.isEmpty ? null : matching.first['_id'].toString();
      });
    } catch (_) {
      // L'invocation reste consultable même si les favoris sont indisponibles.
    }
  }

  Future<void> basculerFavori() async {
    if (invocation == null || savingFavorite) return;

    final loggedIn = await AuthService.isLoggedIn();

    if (!mounted) return;

    if (!loggedIn) {
      final result = await Navigator.push<bool>(
        context,
        MaterialPageRoute(builder: (_) => const AuthPage()),
      );

      if (!mounted || result != true) return;

      await actualiserEtatFavori();
    }

    if (!mounted) return;

    setState(() => savingFavorite = true);

    try {
      if (favoriteId != null) {
        await FavoritesService.removeFavorite(favoriteId!);

        if (!mounted) return;

        setState(() => favoriteId = null);
        afficherMessage('Invocation retirée des favoris.');
      } else {
        final favorite = await FavoritesService.addFavorite(
          type: 'invocation',
          itemId: invocation!['_id'].toString(),
        );

        if (!mounted) return;

        setState(() {
          favoriteId = favorite['_id'].toString();
        });

        afficherMessage('Invocation ajoutée aux favoris.');
      }
    } catch (error) {
      await actualiserEtatFavori();

      if (!mounted) return;

      afficherMessage(
        error.toString().replaceFirst('Exception: ', ''),
      );
    } finally {
      if (mounted) {
        setState(() => savingFavorite = false);
      }
    }
  }

  void afficherMessage(String message) {
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text(message),
        backgroundColor: card,
        behavior: SnackBarBehavior.floating,
      ),
    );
  }

  String get dateFormatee {
    if (date == null) return '';

    final parts = date!.split('-');

    if (parts.length != 3) return date!;

    return '${parts[2]}/${parts[1]}/${parts[0]}';
  }

  Widget construireMetadonnee({
    required IconData icon,
    required String label,
    required String valeur,
  }) {
    return Container(
      width: double.infinity,
      margin: const EdgeInsets.only(top: 16),
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: background.withValues(alpha: 0.65),
        borderRadius: BorderRadius.circular(16),
        border: Border.all(
          color: gold.withValues(alpha: 0.20),
        ),
      ),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Icon(
            icon,
            color: gold,
            size: 21,
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  label.toUpperCase(),
                  style: const TextStyle(
                    color: gold,
                    fontSize: 10,
                    letterSpacing: 1.3,
                    fontWeight: FontWeight.bold,
                  ),
                ),
                const SizedBox(height: 6),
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

  Widget construireInvocation() {
    final arabe = invocation?['arabe']?.toString() ?? '';
    final phonetic = invocation?['phonetic']?.toString() ??
        invocation?['phonetique']?.toString() ??
        '';
    final francais = invocation?['francais']?.toString() ?? '';

    final imam = invocation?['imam']?.toString().trim() ?? '';
    final reference = invocation?['reference']?.toString().trim() ?? '';
    final nature = invocation?['nature']?.toString().trim() ?? '';

    return Container(
      width: double.infinity,
      padding: const EdgeInsets.all(24),
      decoration: BoxDecoration(
        color: card,
        borderRadius: BorderRadius.circular(24),
        border: Border.all(
          color: gold.withValues(alpha: 0.35),
        ),
        boxShadow: [
          BoxShadow(
            color: Colors.black.withValues(alpha: 0.2),
            blurRadius: 20,
            offset: const Offset(0, 8),
          ),
        ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Row(
            children: [
              const Icon(
                Icons.auto_awesome,
                color: gold,
                size: 20,
              ),
              const SizedBox(width: 8),
              const Expanded(
                child: Text(
                  'TON INSTANT SPIRITUEL',
                  style: TextStyle(
                    color: gold,
                    fontWeight: FontWeight.bold,
                    letterSpacing: 1.5,
                    fontSize: 12,
                  ),
                ),
              ),
              IconButton(
                tooltip: favoriteId == null
                    ? 'Ajouter aux favoris'
                    : 'Retirer des favoris',
                onPressed: savingFavorite ? null : basculerFavori,
                icon: savingFavorite
                    ? const SizedBox(
                        width: 20,
                        height: 20,
                        child: CircularProgressIndicator(
                          strokeWidth: 2,
                          color: gold,
                        ),
                      )
                    : Icon(
                        favoriteId == null
                            ? Icons.star_border_rounded
                            : Icons.star_rounded,
                        color: gold,
                        size: 30,
                      ),
              ),
            ],
          ),
          const SizedBox(height: 32),
          Text(
            arabe,
            textAlign: TextAlign.center,
            textDirection: TextDirection.rtl,
            style: const TextStyle(
              color: Colors.white,
              fontSize: 29,
              height: 2,
              fontWeight: FontWeight.w500,
            ),
          ),
          const SizedBox(height: 28),
          Container(
            height: 1,
            color: gold.withValues(alpha: 0.25),
          ),
          const SizedBox(height: 24),
          const Text(
            'PHONÉTIQUE',
            textAlign: TextAlign.center,
            style: TextStyle(
              color: gold,
              fontSize: 11,
              letterSpacing: 1.5,
              fontWeight: FontWeight.bold,
            ),
          ),
          const SizedBox(height: 12),
          Text(
            phonetic,
            textAlign: TextAlign.center,
            style: const TextStyle(
              color: Colors.white70,
              fontSize: 17,
              height: 1.6,
              fontStyle: FontStyle.italic,
            ),
          ),
          const SizedBox(height: 28),
          const Text(
            'SIGNIFICATION',
            textAlign: TextAlign.center,
            style: TextStyle(
              color: gold,
              fontSize: 11,
              letterSpacing: 1.5,
              fontWeight: FontWeight.bold,
            ),
          ),
          const SizedBox(height: 12),
          Text(
            francais,
            textAlign: TextAlign.center,
            style: const TextStyle(
              color: Colors.white,
              fontSize: 19,
              height: 1.6,
              fontWeight: FontWeight.w500,
            ),
          ),

          // Attribution à l'imam associé dans la base de données.
          if (imam.isNotEmpty)
            construireMetadonnee(
              icon: Icons.person_outline_rounded,
              label: 'Attribution',
              valeur: imam,
            ),

          // Référence bibliographique ou source renseignée.
          if (reference.isNotEmpty)
            construireMetadonnee(
              icon: Icons.menu_book_rounded,
              label: 'Référence',
              valeur: reference,
            ),

          // Indique notamment lorsqu'il s'agit d'une adaptation.
          if (nature.isNotEmpty)
            construireMetadonnee(
              icon: Icons.info_outline_rounded,
              label: 'Nature du texte',
              valeur: nature,
            ),

          const SizedBox(height: 24),
          Text(
            'Invocation du $dateFormatee',
            textAlign: TextAlign.center,
            style: const TextStyle(
              color: Colors.white54,
              fontSize: 12,
            ),
          ),
        ],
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
        title: const Text(
          'Invocation du jour',
          style: TextStyle(
            color: Colors.white,
            fontWeight: FontWeight.bold,
          ),
        ),
        centerTitle: true,
        actions: [
          IconButton(
            tooltip: 'Actualiser',
            onPressed: loading ? null : chargerInvocation,
            icon: const Icon(
              Icons.refresh_rounded,
              color: gold,
            ),
          ),
        ],
      ),
      body: SafeArea(
        child: Center(
          child: SingleChildScrollView(
            padding: const EdgeInsets.all(20),
            child: ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 520),
              child: loading
                  ? const Padding(
                      padding: EdgeInsets.all(48),
                      child: CircularProgressIndicator(color: gold),
                    )
                  : errorMessage != null
                      ? Column(
                          children: [
                            const Icon(
                              Icons.cloud_off_rounded,
                              color: gold,
                              size: 48,
                            ),
                            const SizedBox(height: 16),
                            Text(
                              errorMessage!,
                              textAlign: TextAlign.center,
                              style: const TextStyle(
                                color: Colors.white70,
                              ),
                            ),
                            const SizedBox(height: 20),
                            ElevatedButton.icon(
                              onPressed: chargerInvocation,
                              icon: const Icon(Icons.refresh),
                              label: const Text('Réessayer'),
                            ),
                          ],
                        )
                      : invocation == null
                          ? const Text(
                              'Aucune invocation disponible.',
                              style: TextStyle(color: Colors.white70),
                            )
                          : Column(
                              children: [
                                const Text(
                                  'Un moment pour se recentrer,'
                                  '\nse recueillir et méditer.',
                                  textAlign: TextAlign.center,
                                  style: TextStyle(
                                    color: Colors.white70,
                                    fontSize: 16,
                                    height: 1.6,
                                  ),
                                ),
                                const SizedBox(height: 28),
                                construireInvocation(),
                                const SizedBox(height: 24),
                                const Text(
                                  'Prends le temps de méditer sur son sens.',
                                  textAlign: TextAlign.center,
                                  style: TextStyle(
                                    color: Colors.white54,
                                    fontSize: 13,
                                  ),
                                ),
                              ],
                            ),
            ),
          ),
        ),
      ),
    );
  }
}
