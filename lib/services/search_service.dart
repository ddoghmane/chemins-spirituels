import 'dart:convert';

import 'package:http/http.dart' as http;

import 'api_config.dart';

class SearchService {
  static const int minQueryLength = 2;
  static const int maxQueryLength = 100;

  static const String genericError = 'Impossible d’effectuer la recherche.';

  static Future<Map<String, dynamic>> search(
    String query, {
    http.Client? client,
  }) async {
    final cleanedQuery = query.trim();

    if (cleanedQuery.length < minQueryLength) {
      throw Exception('Saisis au moins 2 caractères.');
    }

    if (cleanedQuery.length > maxQueryLength) {
      throw Exception('La recherche ne peut pas dépasser 100 caractères.');
    }

    final uri = Uri.parse(ApiConfig.searchUrl)
        .replace(queryParameters: {'q': cleanedQuery});

    final httpClient = client ?? http.Client();
    final shouldCloseClient = client == null;

    try {
      final response = await httpClient
          .get(uri)
          .timeout(const Duration(seconds: 15));

      dynamic data;

      try {
        data = jsonDecode(response.body);
      } on FormatException {
        throw Exception(genericError);
      }

      if (response.statusCode != 200) {
        final message = data is Map && data['message'] is String
            ? data['message'] as String
            : genericError;

        throw Exception(message);
      }

      if (data is! Map<String, dynamic>) {
        throw Exception(genericError);
      }

      return Map<String, dynamic>.from(data);
    } finally {
      if (shouldCloseClient) {
        httpClient.close();
      }
    }
  }
}
