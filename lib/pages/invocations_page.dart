import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;

import '../services/api_config.dart';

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

  static const Color gold = Color(0xFFE0C084);
  static const Color background = Color(0xFF101010);
  static const Color cardColor = Color(0xFF1B1B1B);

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

  Widget construireCarte(dynamic inv) {
    final titre = inv['titre'] ?? 'Invocation';
    final arabe = inv['arabe'] ?? '';
    final phonetique =
        inv['phonetique'] ?? inv['phonétique'] ?? inv['phonetic'] ?? '';
    final francais = inv['francais'] ?? inv['traduction'] ?? '';

    return Card(
      color: cardColor,
      margin: const EdgeInsets.all(12),
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              titre.toString(),
              style: const TextStyle(
                color: gold,
                fontSize: 20,
                fontWeight: FontWeight.bold,
              ),
            ),
            const SizedBox(height: 15),
            Text(
              arabe.toString(),
              textDirection: TextDirection.rtl,
              style: const TextStyle(fontSize: 26, color: Colors.white),
            ),
            const SizedBox(height: 15),
            Text(
              phonetique.toString(),
              style: const TextStyle(
                color: Colors.white70,
                fontStyle: FontStyle.italic,
              ),
            ),
            const SizedBox(height: 15),
            Text(
              francais.toString(),
              style: const TextStyle(color: Colors.white),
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
          : RefreshIndicator(
              onRefresh: fetchInvocations,
              color: gold,
              child: ListView.builder(
                physics: const AlwaysScrollableScrollPhysics(),
                itemCount: invocations.length,
                itemBuilder: (context, index) {
                  return construireCarte(invocations[index]);
                },
              ),
            ),
    );
  }
}
