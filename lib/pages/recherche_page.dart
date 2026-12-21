
import 'package:flutter/material.dart';

import '../services/search_service.dart';
import 'imam_detail_page.dart';

class RecherchePage extends StatefulWidget {
  const RecherchePage({super.key});

  @override
  State<RecherchePage> createState() => _RecherchePageState();
}

class _RecherchePageState extends State<RecherchePage> {
  final TextEditingController _controller = TextEditingController();

  Map<String, dynamic>? _results;
  bool _loading = false;
  String? _error;

  int _searchRequestId = 0;

  static const Color gold = Color(0xFFE0C084);
  static const Color background = Color(0xFF0F1A14);
  static const Color cardColor = Color(0xFF1E2A22);

  Future<void> _search([String? value]) async {
    final query = (value ?? _controller.text).trim();
    final requestId = ++_searchRequestId;

    if (query.length < SearchService.minQueryLength) {
      setState(() {
        _results = null;
        _loading = false;
        _error = 'Saisis au moins 2 caractères.';
      });
      return;
    }

    if (query.length > SearchService.maxQueryLength) {
      setState(() {
        _results = null;
        _loading = false;
        _error = 'La recherche ne peut pas dépasser 100 caractères.';
      });
      return;
    }

    FocusScope.of(context).unfocus();

    setState(() {
      _loading = true;
      _error = null;
      _results = null;
    });

    try {
      final results = await SearchService.search(query);

      if (!mounted || requestId != _searchRequestId) return;

      setState(() {
        _results = results;
        _loading = false;
      });
    } catch (e) {
      if (!mounted || requestId != _searchRequestId) return;

      setState(() {
        _loading = false;
        _error = e.toString().replaceFirst('Exception: ', '');
      });
    }
  }

  String _readText(Map<String, dynamic> data, List<String> fields) {
    for (final field in fields) {
      final value = data[field];

      if (value != null) {
        final text = value.toString().trim();

        if (text.isNotEmpty) return text;
      }
    }

    return '';
  }

  List<Map<String, dynamic>> _readItems(dynamic value) {
    if (value is! List) return [];

    return value.whereType<Map>().map((item) {
      return item.map((key, value) => MapEntry(key.toString(), value));
    }).toList();
  }

  void _openImam(String name) {
    Navigator.push(
      context,
      MaterialPageRoute(builder: (_) => ImamDetailPage(imam: name)),
    );
  }

  Widget _metadata(String label, String value, IconData icon) {
    if (value.trim().isEmpty) return const SizedBox.shrink();

    return Padding(
      padding: const EdgeInsets.only(top: 12),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Icon(icon, color: gold, size: 18),
          const SizedBox(width: 9),
          Expanded(
            child: RichText(
              text: TextSpan(
                style: const TextStyle(
                  color: Colors.white70,
                  fontSize: 13,
                  height: 1.5,
                ),
                children: [
                  TextSpan(
                    text: '$label : ',
                    style: const TextStyle(
                      color: gold,
                      fontWeight: FontWeight.bold,
                    ),
                  ),
                  TextSpan(text: value),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }

  void _showInvocation(Map<String, dynamic> invocation) {
    final titre = _readText(invocation, ['titre']);
    final categorie = _readText(invocation, ['categorie']);
    final arabe = _readText(invocation, ['arabe']);
    final phonetique = _readText(invocation, [
      'phonetique',
      'phonétique',
      'phonetic',
    ]);
    final francais = _readText(invocation, ['francais', 'traduction']);
    final reference = _readText(invocation, ['reference']);
    final imam = _readText(invocation, ['imam']);
    final religion = _readText(invocation, ['religion']);
    final nature = _readText(invocation, ['nature']);
    final origine = _readText(invocation, ['origine']);

    showDialog(
      context: context,
      builder: (dialogContext) {
        return AlertDialog(
          backgroundColor: cardColor,
          title: Text(
            titre.isNotEmpty ? titre : 'Invocation',
            style: const TextStyle(
              color: gold,
              fontWeight: FontWeight.bold,
            ),
          ),
          content: SingleChildScrollView(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                if (categorie.isNotEmpty)
                  Padding(
                    padding: const EdgeInsets.only(bottom: 18),
                    child: Text(
                      categorie,
                      style: const TextStyle(
                        color: gold,
                        fontSize: 13,
                        fontWeight: FontWeight.w600,
                      ),
                    ),
                  ),
                if (arabe.isNotEmpty) ...[
                  Text(
                    arabe,
                    textAlign: TextAlign.center,
                    textDirection: TextDirection.rtl,
                    style: const TextStyle(
                      color: Colors.white,
                      fontSize: 25,
                      height: 1.8,
                    ),
                  ),
                  const SizedBox(height: 20),
                ],
                if (phonetique.isNotEmpty) ...[
                  Text(
                    phonetique,
                    textAlign: TextAlign.center,
                    style: const TextStyle(
                      color: gold,
                      fontStyle: FontStyle.italic,
                      height: 1.6,
                    ),
                  ),
                  const SizedBox(height: 18),
                ],
                if (francais.isNotEmpty)
                  Text(
                    francais,
                    style: const TextStyle(
                      color: Colors.white,
                      fontSize: 16,
                      height: 1.6,
                    ),
                  ),
                const SizedBox(height: 8),
                _metadata('Religion', religion, Icons.account_balance_outlined),
                _metadata('Nature du texte', nature, Icons.info_outline),
                _metadata('Origine', origine, Icons.history_edu_outlined),
                _metadata('Référence', reference, Icons.menu_book_outlined),
                _metadata(
                  'Personnalité associée',
                  imam,
                  Icons.person_outline,
                ),
                if (arabe.isEmpty &&
                    phonetique.isEmpty &&
                    francais.isEmpty &&
                    categorie.isEmpty &&
                    religion.isEmpty &&
                    nature.isEmpty &&
                    origine.isEmpty &&
                    reference.isEmpty &&
                    imam.isEmpty)
                  const Text(
                    'Aucun détail supplémentaire disponible.',
                    style: TextStyle(color: Colors.white70),
                  ),
              ],
            ),
          ),
          actions: [
            TextButton(
              onPressed: () => Navigator.pop(dialogContext),
              child: const Text('Fermer', style: TextStyle(color: gold)),
            ),
            if (imam.isNotEmpty)
              TextButton(
                onPressed: () {
                  Navigator.pop(dialogContext);
                  _openImam(imam);
                },
                child: const Text(
                  'Voir la fiche',
                  style: TextStyle(color: gold),
                ),
              ),
          ],
        );
      },
    );
  }

  Widget _sectionTitle(String title, int count, IconData icon) {
    return Padding(
      padding: const EdgeInsets.only(top: 24, bottom: 10),
      child: Row(
        children: [
          Icon(icon, color: gold),
          const SizedBox(width: 10),
          Expanded(
            child: Text(
              title,
              style: const TextStyle(
                color: gold,
                fontSize: 18,
                fontWeight: FontWeight.bold,
              ),
            ),
          ),
          Text('$count', style: const TextStyle(color: Colors.white70)),
        ],
      ),
    );
  }

  Widget _buildImamCard(Map<String, dynamic> imam) {
    final name = _readText(imam, ['nom']);
    final subtitle = _readText(imam, ['idee_principale', 'biographie']);
    final religion = _readText(imam, ['religion']);

    return Card(
      color: cardColor,
      margin: const EdgeInsets.only(bottom: 10),
      child: ListTile(
        leading: const CircleAvatar(
          backgroundColor: background,
          child: Icon(Icons.person_outline, color: gold),
        ),
        title: Text(
          name.isNotEmpty ? name : 'Personnalité',
          style: const TextStyle(
            color: Colors.white,
            fontWeight: FontWeight.bold,
          ),
        ),
        subtitle: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            if (religion.isNotEmpty)
              Text(
                religion,
                style: const TextStyle(color: gold, fontSize: 12),
              ),
            if (subtitle.isNotEmpty)
              Text(
                subtitle,
                maxLines: 2,
                overflow: TextOverflow.ellipsis,
                style: const TextStyle(color: Colors.white70),
              ),
          ],
        ),
        trailing: const Icon(
          Icons.arrow_forward_ios,
          color: gold,
          size: 16,
        ),
        onTap: name.isNotEmpty ? () => _openImam(name) : null,
      ),
    );
  }

  Widget _buildInvocationCard(Map<String, dynamic> invocation) {
    final title = _readText(invocation, ['titre']);
    final imam = _readText(invocation, ['imam']);
    final categorie = _readText(invocation, ['categorie']);
    final traduction = _readText(invocation, ['francais', 'traduction']);

    return Card(
      color: cardColor,
      margin: const EdgeInsets.only(bottom: 10),
      child: ListTile(
        leading: const CircleAvatar(
          backgroundColor: background,
          child: Icon(Icons.auto_awesome, color: gold),
        ),
        title: Text(
          title.isNotEmpty ? title : 'Invocation',
          style: const TextStyle(
            color: Colors.white,
            fontWeight: FontWeight.bold,
          ),
        ),
        subtitle: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            if (categorie.isNotEmpty)
              Text(
                categorie,
                style: const TextStyle(color: gold, fontSize: 12),
              ),
            if (imam.isNotEmpty)
              Text(
                'Personnalité associée : $imam',
                style: const TextStyle(color: Colors.white70, fontSize: 12),
              ),
            if (traduction.isNotEmpty)
              Text(
                traduction,
                maxLines: 2,
                overflow: TextOverflow.ellipsis,
                style: const TextStyle(color: Colors.white70),
              ),
          ],
        ),
        trailing: const Icon(
          Icons.arrow_forward_ios,
          color: gold,
          size: 16,
        ),
        onTap: () => _showInvocation(invocation),
      ),
    );
  }

  void _clearSearch() {
    _searchRequestId++;

    _controller.clear();
    FocusScope.of(context).unfocus();

    setState(() {
      _results = null;
      _error = null;
      _loading = false;
    });
  }

  @override
  void dispose() {
    _searchRequestId++;
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final imams = _readItems(_results?['imams']);
    final invocations = _readItems(_results?['invocations']);
    final total = imams.length + invocations.length;

    return Scaffold(
      backgroundColor: background,
      appBar: AppBar(
        title: const Text(
          'Recherche',
          style: TextStyle(color: gold, fontWeight: FontWeight.bold),
        ),
        centerTitle: true,
        backgroundColor: background,
      ),
      body: SafeArea(
        child: ListView(
          padding: const EdgeInsets.all(16),
          children: [
            const Text(
              'Explore les chemins spirituels',
              style: TextStyle(
                color: Colors.white,
                fontSize: 21,
                fontWeight: FontWeight.bold,
              ),
            ),
            const SizedBox(height: 8),
            const Text(
              'Recherche une personnalité, une invocation ou un thème.',
              style: TextStyle(color: Colors.white70),
            ),
            const SizedBox(height: 20),
            TextField(
              controller: _controller,
              style: const TextStyle(color: Colors.white),
              textInputAction: TextInputAction.search,
              onSubmitted: _search,
              decoration: InputDecoration(
                hintText: 'Ex. : patience, sagesse, pardon...',
                hintStyle: const TextStyle(color: Colors.white54),
                prefixIcon: const Icon(Icons.search, color: gold),
                suffixIcon: IconButton(
                  icon: const Icon(Icons.clear, color: Colors.white70),
                  onPressed: _clearSearch,
                ),
                filled: true,
                fillColor: cardColor,
                border: OutlineInputBorder(
                  borderRadius: BorderRadius.circular(14),
                  borderSide: BorderSide.none,
                ),
              ),
            ),
            const SizedBox(height: 12),
            SizedBox(
              height: 48,
              child: FilledButton.icon(
                onPressed: _loading ? null : () => _search(),
                style: FilledButton.styleFrom(
                  backgroundColor: gold,
                  foregroundColor: background,
                ),
                icon: const Icon(Icons.search),
                label: const Text(
                  'Rechercher',
                  style: TextStyle(fontWeight: FontWeight.bold),
                ),
              ),
            ),
            if (_loading)
              const Padding(
                padding: EdgeInsets.all(35),
                child: Center(
                  child: CircularProgressIndicator(color: gold),
                ),
              ),
            if (_error != null && !_loading)
              Padding(
                padding: const EdgeInsets.only(top: 25),
                child: Text(
                  _error!,
                  textAlign: TextAlign.center,
                  style: const TextStyle(color: Colors.orangeAccent),
                ),
              ),
            if (_results != null && !_loading) ...[
              const SizedBox(height: 15),
              Text(
                '$total résultat(s) trouvé(s)',
                style: const TextStyle(color: Colors.white70),
              ),
              if (imams.isNotEmpty) ...[
                _sectionTitle(
                  'Personnalités',
                  imams.length,
                  Icons.people_outline,
                ),
                ...imams.map(_buildImamCard),
              ],
              if (invocations.isNotEmpty) ...[
                _sectionTitle(
                  'Invocations',
                  invocations.length,
                  Icons.auto_awesome,
                ),
                ...invocations.map(_buildInvocationCard),
              ],
              if (total == 0)
                const Padding(
                  padding: EdgeInsets.all(30),
                  child: Text(
                    'Aucun résultat. Essaie un autre mot-clé.',
                    textAlign: TextAlign.center,
                    style: TextStyle(color: Colors.white70),
                  ),
                ),
            ],
          ],
        ),
      ),
    );
  }
}
