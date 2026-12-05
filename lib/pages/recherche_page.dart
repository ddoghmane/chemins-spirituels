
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

  static const Color gold = Color(0xFFE0C084);
  static const Color background = Color(0xFF0F1A14);
  static const Color cardColor = Color(0xFF1E2A22);

  Future<void> _search([String? value]) async {
    final query = (value ?? _controller.text).trim();

    if (query.length < 2) {
      setState(() {
        _results = null;
        _error = 'Saisis au moins 2 caractères.';
      });
      return;
    }

    FocusScope.of(context).unfocus();

    setState(() {
      _loading = true;
      _error = null;
    });

    try {
      final results = await SearchService.search(query);

      if (!mounted) return;

      setState(() {
        _results = results;
        _loading = false;
      });
    } catch (e) {
      if (!mounted) return;

      setState(() {
        _loading = false;
        _error = e.toString().replaceFirst('Exception: ', '');
      });
    }
  }

  void _openImam(String name) {
    Navigator.push(
      context,
      MaterialPageRoute(
        builder: (_) => ImamDetailPage(imam: name),
      ),
    );
  }

  void _showInvocation(Map<String, dynamic> invocation) {
    final imam = invocation['imam']?.toString();

    if (imam != null && imam.trim().isNotEmpty) {
      _openImam(imam);
      return;
    }

    showDialog(
      context: context,
      builder: (context) {
        final titre = invocation['titre']?.toString() ?? 'Invocation';
        final arabe = invocation['arabe']?.toString() ?? '';
        final phonetique =
            invocation['phonetique'] ??
            invocation['phonétique'] ??
            invocation['phonetic'] ??
            '';
        final francais =
            invocation['francais'] ??
            invocation['traduction'] ??
            '';

        return AlertDialog(
          backgroundColor: cardColor,
          title: Text(
            titre,
            style: const TextStyle(
              color: gold,
              fontWeight: FontWeight.bold,
            ),
          ),
          content: SingleChildScrollView(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                if (arabe.isNotEmpty) ...[
                  Text(
                    arabe,
                    textAlign: TextAlign.center,
                    textDirection: TextDirection.rtl,
                    style: const TextStyle(
                      color: Colors.white,
                      fontSize: 25,
                    ),
                  ),
                  const SizedBox(height: 20),
                ],
                if (phonetique.toString().isNotEmpty) ...[
                  Text(
                    phonetique.toString(),
                    style: const TextStyle(
                      color: gold,
                      fontStyle: FontStyle.italic,
                    ),
                  ),
                  const SizedBox(height: 15),
                ],
                Text(
                  francais.toString(),
                  style: const TextStyle(
                    color: Colors.white,
                    fontSize: 16,
                  ),
                ),
              ],
            ),
          ),
          actions: [
            TextButton(
              onPressed: () => Navigator.pop(context),
              child: const Text(
                'Fermer',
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
          Text(
            '$count',
            style: const TextStyle(color: Colors.white70),
          ),
        ],
      ),
    );
  }

  Widget _buildImamCard(Map<String, dynamic> imam) {
    final name = imam['nom']?.toString() ?? 'Personnalité';
    final subtitle = imam['idee_principale']?.toString() ?? '';
    final biography = imam['biographie']?.toString() ?? '';

    return Card(
      color: cardColor,
      margin: const EdgeInsets.only(bottom: 10),
      child: ListTile(
        leading: const CircleAvatar(
          backgroundColor: background,
          child: Icon(Icons.person_outline, color: gold),
        ),
        title: Text(
          name,
          style: const TextStyle(
            color: Colors.white,
            fontWeight: FontWeight.bold,
          ),
        ),
        subtitle: Text(
          subtitle.isNotEmpty ? subtitle : biography,
          maxLines: 2,
          overflow: TextOverflow.ellipsis,
          style: const TextStyle(color: Colors.white70),
        ),
        trailing: const Icon(
          Icons.arrow_forward_ios,
          color: gold,
          size: 16,
        ),
        onTap: () => _openImam(name),
      ),
    );
  }

  Widget _buildInvocationCard(Map<String, dynamic> invocation) {
    final title = invocation['titre']?.toString() ?? 'Invocation';
    final imam = invocation['imam']?.toString() ?? '';
    final traduction =
        invocation['francais'] ??
        invocation['traduction'] ??
        '';

    return Card(
      color: cardColor,
      margin: const EdgeInsets.only(bottom: 10),
      child: ListTile(
        leading: const CircleAvatar(
          backgroundColor: background,
          child: Icon(Icons.auto_awesome, color: gold),
        ),
        title: Text(
          title,
          style: const TextStyle(
            color: Colors.white,
            fontWeight: FontWeight.bold,
          ),
        ),
        subtitle: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            if (imam.isNotEmpty)
              Text(
                imam,
                style: const TextStyle(color: gold, fontSize: 12),
              ),
            if (traduction.toString().isNotEmpty)
              Text(
                traduction.toString(),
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

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final imams = List<Map<String, dynamic>>.from(
      (_results?['imams'] as List? ?? [])
          .map((item) => Map<String, dynamic>.from(item)),
    );

    final invocations = List<Map<String, dynamic>>.from(
      (_results?['invocations'] as List? ?? [])
          .map((item) => Map<String, dynamic>.from(item)),
    );

    final total = imams.length + invocations.length;

    return Scaffold(
      backgroundColor: background,
      appBar: AppBar(
        title: const Text(
          'Recherche',
          style: TextStyle(
            color: gold,
            fontWeight: FontWeight.bold,
          ),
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
                  onPressed: () {
                    _controller.clear();
                    setState(() {
                      _results = null;
                      _error = null;
                    });
                  },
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
