import 'dart:convert';

import 'package:http/http.dart' as http;

import 'api_config.dart';
import 'auth_service.dart';

class FavoritesService {
  static Future<Map<String, String>> _headers() async {
    final token = await AuthService.getToken();

    if (token == null || token.isEmpty) {
      throw Exception('Connecte-toi pour gérer tes favoris.');
    }

    return {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer $token',
    };
  }

  // Récupérer les favoris du compte connecté.
  static Future<List<dynamic>> getFavorites() async {
    final response = await http.get(
      Uri.parse(ApiConfig.favoritesUrl),
      headers: await _headers(),
    ).timeout(const Duration(seconds: 15));

    final data = jsonDecode(response.body);

    if (response.statusCode != 200) {
      throw Exception(
        data['message'] ?? 'Impossible de récupérer les favoris.',
      );
    }

    return List<dynamic>.from(data);
  }

  // Ajouter un cheikh ou une invocation.
  static Future<Map<String, dynamic>> addFavorite({
    required String type,
    required String itemId,
  }) async {
    final response = await http.post(
      Uri.parse(ApiConfig.favoritesUrl),
      headers: await _headers(),
      body: jsonEncode({
        'type': type,
        'itemId': itemId,
      }),
    ).timeout(const Duration(seconds: 15));

    final data = jsonDecode(response.body);

    if (response.statusCode != 201) {
      throw Exception(
        data['message'] ?? 'Impossible d’ajouter le favori.',
      );
    }

    return Map<String, dynamic>.from(data['favorite']);
  }

  // Retirer un favori avec son identifiant MongoDB.
  static Future<void> removeFavorite(String favoriteId) async {
    final response = await http.delete(
      Uri.parse('${ApiConfig.favoritesUrl}/$favoriteId'),
      headers: await _headers(),
    ).timeout(const Duration(seconds: 15));

    if (response.statusCode != 200) {
      final data = jsonDecode(response.body);

      throw Exception(
        data['message'] ?? 'Impossible de retirer le favori.',
      );
    }
  }
}
