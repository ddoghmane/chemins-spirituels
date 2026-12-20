import 'package:flutter/material.dart';

import '../services/names_of_allah_service.dart';

class NamesOfAllahPage extends StatefulWidget {
  const NamesOfAllahPage({super.key});

  @override
  State<NamesOfAllahPage> createState() => _NamesOfAllahPageState();
}

class _NamesOfAllahPageState extends State<NamesOfAllahPage> {
  static const Color background = Color(0xFF0F1A14);
  static const Color cardColor = Color(0xFF1E2A22);
  static const Color gold = Color(0xFFE0C084);
  static const Color muted = Color(0xFFB5C2B8);

  final TextEditingController _searchController = TextEditingController();

  List<Map<String, dynamic>> names = [];
  bool loading = true;
  String? error;
  String searchQuery = '';

  @override
  void initState() {
    super.initState();
    chargerNoms();
  }

  @override
  void dispose() {
    _searchController.dispose();
    super.dispose();
  }

  Future<void> chargerNoms() async {
    setState(() {
      loading = true;
      error = null;
    });

    try {
      final result = await NamesOfAllahService.getNames();

      if (!mounted) return;

      setState(() {
        names = result;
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

  List<Map<String, dynamic>> get nomsFiltres {
    final query = searchQuery.trim().toLowerCase();

    if (query.isEmpty) return names;

    return names.where((nom) {
      final champs = [
        nom['numero'],
        nom['arabe'],
        nom['translitteration'],
        nom['nomFrancais'],
        nom['signification'],
      ];

      return champs.any(
        (champ) => champ.toString().toLowerCase().contains(query),
      );
    }).toList();
  }

  void afficherDetail(Map<String, dynamic> nom) {
    final source = nom['source'] is Map
        ? Map<String, dynamic>.from(nom['source'] as Map)
        : <String, dynamic>{};

    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: cardColor,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(26)),
      ),
      builder: (context) {
        return SafeArea(
          child: SingleChildScrollView(
            padding: const EdgeInsets.fromLTRB(24, 16, 24, 32),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                Center(
                  child: Container(
                    width: 42,
                    height: 4,
                    decoration: BoxDecoration(
                      color: muted.withValues(alpha: 0.4),
                      borderRadius: BorderRadius.circular(10),
                    ),
                  ),
                ),
                const SizedBox(height: 28),
                Text(
                  'Nom ${nom['numero'] ?? ''} sur 99',
                  textAlign: TextAlign.center,
                  style: const TextStyle(
                    color: gold,
                    fontSize: 13,
                    letterSpacing: 1.2,
                    fontWeight: FontWeight.w600,
                  ),
                ),
                const SizedBox(height: 20),
                Text(
                  nom['arabe']?.toString() ?? '',
                  textAlign: TextAlign.center,
                  textDirection: TextDirection.rtl,
                  style: const TextStyle(
                    color: gold,
                    fontSize: 42,
                    height: 1.8,
                    fontWeight: FontWeight.w600,
                  ),
                ),
                const SizedBox(height: 12),
                Text(
                  nom['translitteration']?.toString() ?? '',
                  textAlign: TextAlign.center,
                  style: const TextStyle(
                    color: Colors.white,
                    fontSize: 24,
                    fontWeight: FontWeight.bold,
                  ),
                ),
                const SizedBox(height: 8),
                Text(
                  nom['nomFrancais']?.toString() ?? '',
                  textAlign: TextAlign.center,
                  style: const TextStyle(
                    color: gold,
                    fontSize: 17,
                    fontWeight: FontWeight.w500,
                  ),
                ),
                const SizedBox(height: 28),
                _sectionDetail(
                  titre: 'Signification',
                  contenu:
                      nom['signification']?.toString() ??
                      'Aucune signification disponible.',
                  icone: Icons.auto_awesome_outlined,
                ),
                const SizedBox(height: 18),
                _sectionDetail(
                  titre: 'Explication',
                  contenu:
                      nom['explication']?.toString() ??
                      'Aucune explication disponible.',
                  icone: Icons.menu_book_rounded,
                ),
                const SizedBox(height: 18),
                _sectionDetail(
                  titre: 'Source',
                  contenu: [
                    source['type']?.toString() ?? '',
                    source['reference']?.toString() ?? '',
                  ].where((value) => value.isNotEmpty).join(' — '),
                  icone: Icons.library_books_outlined,
                ),
                const SizedBox(height: 18),
                Text(
                  nom['selectionSource']?.toString() ?? '',
                  textAlign: TextAlign.center,
                  style: const TextStyle(
                    color: muted,
                    fontSize: 11,
                    height: 1.5,
                  ),
                ),
                const SizedBox(height: 20),
                OutlinedButton(
                  onPressed: () => Navigator.pop(context),
                  style: OutlinedButton.styleFrom(
                    foregroundColor: gold,
                    side: BorderSide(color: gold.withValues(alpha: 0.5)),
                    padding: const EdgeInsets.symmetric(vertical: 14),
                  ),
                  child: const Text('Fermer'),
                ),
              ],
            ),
          ),
        );
      },
    );
  }

  Widget _sectionDetail({
    required String titre,
    required String contenu,
    required IconData icone,
  }) {
    return Container(
      padding: const EdgeInsets.all(17),
      decoration: BoxDecoration(
        color: background,
        borderRadius: BorderRadius.circular(17),
        border: Border.all(color: gold.withValues(alpha: 0.16)),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Icon(icone, color: gold, size: 19),
              const SizedBox(width: 9),
              Text(
                titre,
                style: const TextStyle(
                  color: gold,
                  fontSize: 15,
                  fontWeight: FontWeight.bold,
                ),
              ),
            ],
          ),
          const SizedBox(height: 12),
          Text(
            contenu.isEmpty ? 'Information non disponible.' : contenu,
            style: const TextStyle(
              color: Colors.white,
              fontSize: 14,
              height: 1.7,
            ),
          ),
        ],
      ),
    );
  }

  Widget construireEntete() {
    return Padding(
      padding: const EdgeInsets.fromLTRB(20, 12, 20, 20),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Text(
            'Les plus beaux noms',
            style: TextStyle(
              color: gold,
              fontSize: 13,
              fontWeight: FontWeight.w600,
              letterSpacing: 1.2,
            ),
          ),
          const SizedBox(height: 8),
          const Text(
            'Les 99 noms d’Allah',
            style: TextStyle(
              color: Colors.white,
              fontSize: 27,
              fontWeight: FontWeight.bold,
            ),
          ),
          const SizedBox(height: 10),
          Text(
            '${names.length} noms à découvrir et à méditer',
            style: const TextStyle(color: muted, fontSize: 14),
          ),
          const SizedBox(height: 20),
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

  Widget construireRecherche() {
    return Padding(
      padding: const EdgeInsets.fromLTRB(18, 8, 18, 12),
      child: TextField(
        controller: _searchController,
        onChanged: (value) {
          setState(() {
            searchQuery = value;
          });
        },
        style: const TextStyle(color: Colors.white),
        decoration: InputDecoration(
          hintText: 'Rechercher un nom, une signification...',
          hintStyle: const TextStyle(color: muted, fontSize: 13),
          prefixIcon: const Icon(Icons.search, color: gold),
          suffixIcon: searchQuery.isNotEmpty
              ? IconButton(
                  onPressed: () {
                    _searchController.clear();
                    setState(() {
                      searchQuery = '';
                    });
                  },
                  icon: const Icon(Icons.close, color: muted),
                )
              : null,
          filled: true,
          fillColor: cardColor,
          contentPadding: const EdgeInsets.symmetric(vertical: 16),
          border: OutlineInputBorder(
            borderRadius: BorderRadius.circular(17),
            borderSide: BorderSide.none,
          ),
          enabledBorder: OutlineInputBorder(
            borderRadius: BorderRadius.circular(17),
            borderSide: BorderSide(color: gold.withValues(alpha: 0.18)),
          ),
          focusedBorder: OutlineInputBorder(
            borderRadius: BorderRadius.circular(17),
            borderSide: const BorderSide(color: gold),
          ),
        ),
      ),
    );
  }

  Widget construireCarte(Map<String, dynamic> nom) {
    final numero = nom['numero']?.toString() ?? '';
    final arabe = nom['arabe']?.toString() ?? '';
    final translitteration = nom['translitteration']?.toString() ?? '';
    final francais = nom['nomFrancais']?.toString() ?? '';
    final signification = nom['signification']?.toString() ?? '';

    return Container(
      margin: const EdgeInsets.symmetric(horizontal: 18, vertical: 7),
      decoration: BoxDecoration(
        color: cardColor,
        borderRadius: BorderRadius.circular(19),
        border: Border.all(color: gold.withValues(alpha: 0.18)),
      ),
      child: Material(
        color: Colors.transparent,
        borderRadius: BorderRadius.circular(19),
        child: InkWell(
          borderRadius: BorderRadius.circular(19),
          onTap: () => afficherDetail(nom),
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Row(
              crossAxisAlignment: CrossAxisAlignment.center,
              children: [
                Container(
                  width: 43,
                  height: 43,
                  alignment: Alignment.center,
                  decoration: BoxDecoration(
                    color: gold.withValues(alpha: 0.10),
                    borderRadius: BorderRadius.circular(13),
                    border: Border.all(color: gold.withValues(alpha: 0.25)),
                  ),
                  child: Text(
                    numero,
                    style: const TextStyle(
                      color: gold,
                      fontWeight: FontWeight.bold,
                      fontSize: 15,
                    ),
                  ),
                ),
                const SizedBox(width: 13),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        translitteration,
                        style: const TextStyle(
                          color: Colors.white,
                          fontSize: 16,
                          fontWeight: FontWeight.bold,
                        ),
                      ),
                      const SizedBox(height: 5),
                      Text(
                        francais,
                        style: const TextStyle(
                          color: gold,
                          fontSize: 13,
                          fontWeight: FontWeight.w500,
                        ),
                      ),
                      const SizedBox(height: 7),
                      Text(
                        signification,
                        maxLines: 2,
                        overflow: TextOverflow.ellipsis,
                        style: const TextStyle(
                          color: muted,
                          fontSize: 12,
                          height: 1.4,
                        ),
                      ),
                    ],
                  ),
                ),
                const SizedBox(width: 10),
                Column(
                  children: [
                    Text(
                      arabe,
                      textDirection: TextDirection.rtl,
                      style: const TextStyle(
                        color: gold,
                        fontSize: 23,
                        height: 1.8,
                      ),
                    ),
                    const Icon(
                      Icons.arrow_forward_ios_rounded,
                      color: muted,
                      size: 13,
                    ),
                  ],
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }

  Widget construireErreur() {
    return Center(
      child: Padding(
        padding: const EdgeInsets.all(28),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            const Icon(Icons.cloud_off_rounded, color: gold, size: 48),
            const SizedBox(height: 18),
            const Text(
              'Impossible de charger les 99 noms',
              textAlign: TextAlign.center,
              style: TextStyle(
                color: Colors.white,
                fontSize: 17,
                fontWeight: FontWeight.bold,
              ),
            ),
            const SizedBox(height: 10),
            Text(
              error ?? 'Une erreur est survenue.',
              textAlign: TextAlign.center,
              style: const TextStyle(color: muted, fontSize: 13),
            ),
            const SizedBox(height: 20),
            ElevatedButton.icon(
              onPressed: chargerNoms,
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

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: background,
      appBar: AppBar(
        backgroundColor: background,
        centerTitle: true,
        title: const Text(
          'Les 99 noms d’Allah',
          style: TextStyle(
            color: gold,
            fontSize: 19,
            fontWeight: FontWeight.bold,
          ),
        ),
        actions: [
          IconButton(
            tooltip: 'Actualiser',
            onPressed: loading ? null : chargerNoms,
            icon: const Icon(Icons.refresh_rounded, color: gold),
          ),
        ],
      ),
      body: loading
          ? const Center(child: CircularProgressIndicator(color: gold))
          : error != null
          ? construireErreur()
          : Column(
              children: [
                construireRecherche(),
                Expanded(
                  child: nomsFiltres.isEmpty
                      ? const Center(
                          child: Text(
                            'Aucun nom trouvé.',
                            style: TextStyle(color: muted),
                          ),
                        )
                      : ListView.builder(
                          padding: const EdgeInsets.only(bottom: 25),
                          itemCount: nomsFiltres.length + 1,
                          itemBuilder: (context, index) {
                            if (index == 0) {
                              return construireEntete();
                            }

                            return construireCarte(nomsFiltres[index - 1]);
                          },
                        ),
                ),
              ],
            ),
    );
  }
}
