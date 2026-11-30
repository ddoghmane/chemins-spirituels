
import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;
import 'imam_detail_page.dart';

class ImamsPage extends StatefulWidget {
  const ImamsPage({super.key});

  @override
  State<ImamsPage> createState() => _ImamsPageState();
}

class _ImamsPageState extends State<ImamsPage> {
  List<dynamic> imams = [];
  bool loading = true;
  String? error;

  @override
  void initState() {
    super.initState();
    chargerImams();
  }

  Future<void> chargerImams() async {
    setState(() {
      loading = true;
      error = null;
    });

    try {
      final response = await http
          .get(Uri.parse('http://localhost:3000/api/imams'))
          .timeout(const Duration(seconds: 10));

      if (response.statusCode == 200) {
        final data = json.decode(response.body);

        setState(() {
          imams = data;
          loading = false;
        });
      } else {
        throw Exception('Erreur serveur : ${response.statusCode}');
      }
    } catch (e) {
      setState(() {
        error = e.toString();
        loading = false;
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFF101010),
      appBar: AppBar(
        backgroundColor: Colors.transparent,
        elevation: 0,
        centerTitle: true,
        title: const Text(
          "Les Maîtres Spirituels",
          style: TextStyle(
            color: Color(0xFFE0C084),
            fontSize: 26,
            fontWeight: FontWeight.bold,
          ),
        ),
        actions: [
          IconButton(
            icon: const Icon(
              Icons.refresh,
              color: Color(0xFFE0C084),
            ),
            onPressed: chargerImams,
          ),
        ],
      ),
      body: loading
          ? const Center(
              child: CircularProgressIndicator(
                color: Color(0xFFE0C084),
              ),
            )
          : error != null
              ? Center(
                  child: Column(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      const Icon(
                        Icons.wifi_off,
                        color: Color(0xFFE0C084),
                        size: 45,
                      ),
                      const SizedBox(height: 15),
                      Text(
                        'Impossible de charger les personnalités',
                        style: const TextStyle(color: Colors.white),
                      ),
                      const SizedBox(height: 10),
                      Text(
                        error!,
                        style: const TextStyle(color: Colors.white70),
                        textAlign: TextAlign.center,
                      ),
                      const SizedBox(height: 15),
                      ElevatedButton(
                        onPressed: chargerImams,
                        child: const Text('Réessayer'),
                      ),
                    ],
                  ),
                )
              : imams.isEmpty
                  ? const Center(
                      child: Text(
                        'Aucune personnalité enregistrée',
                        style: TextStyle(color: Colors.white70),
                      ),
                    )
                  : ListView.builder(
                      itemCount: imams.length,
                      itemBuilder: (context, index) {
                        final imam = imams[index];
                        final nom = imam['nom'] ?? 'Sans nom';
                        final categorie = imam['categorie'] ??
                            imam['doctrine'] ??
                            imam['religion'] ??
                            'Personnalité spirituelle';

                        return Card(
                          color: const Color(0xFF1B1B1B),
                          margin: const EdgeInsets.symmetric(
                            horizontal: 16,
                            vertical: 10,
                          ),
                          shape: RoundedRectangleBorder(
                            borderRadius: BorderRadius.circular(18),
                          ),
                          child: ListTile(
                            contentPadding: const EdgeInsets.all(16),
                            title: Text(
                              nom,
                              style: const TextStyle(
                                color: Color(0xFFE0C084),
                                fontSize: 20,
                                fontWeight: FontWeight.w600,
                              ),
                            ),
                            subtitle: Padding(
                              padding: const EdgeInsets.only(top: 8),
                              child: Text(
                                categorie,
                                style: const TextStyle(
                                  color: Colors.white70,
                                ),
                              ),
                            ),
                            trailing: const Icon(
                              Icons.menu_book,
                              color: Color(0xFFE0C084),
                            ),
                            onTap: () {
                              Navigator.push(
                                context,
                                MaterialPageRoute(
                                  builder: (_) => ImamDetailPage(
                                    imam: nom,
                                  ),
                                ),
                              );
                            },
                          ),
                        );
                      },
                    ),
    );
  }
}
