
import 'dart:convert';

import 'package:http/http.dart' as http;

import 'api_config.dart';

class SearchService {
  static Future<Map<String, dynamic>> search(String query) async {
    final cleanedQuery = query.trim();

    if (cleanedQuery.length < 2) {
      throw Exception('Saisis au moins 2 caractères.');
    }

    final uri = Uri.parse(ApiConfig.searchUrl).replace(
      queryParameters: {'q': cleanedQuery},
    );

    final response = await http.get(uri).timeout(
      const Duration(seconds: 15),
    );

    final data = jsonDecode(response.body);

    if (response.statusCode != 200) {
      throw Exception(
        data is Map
            ? data['message'] ?? 'Impossible d’effectuer la recherche.'
            : 'Impossible d’effectuer la recherche.',
      );
    }

    return Map<String, dynamic>.from(data);
  }
}

