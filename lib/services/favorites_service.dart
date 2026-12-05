
import 'dart:async';
import 'dart:convert';

import 'package:http/http.dart' as http;

import 'api_config.dart';
import 'auth_service.dart';

class FavoritesService {
  static const Duration _timeout = Duration(seconds: 15);

  // Récupération des en-têtes avec le jeton JWT.
  static Future<Map<String, String>> _headers() async {
    final token = await AuthService.getToken();

    if (token == null || token.isEmpty) {
      throw Exception('Connecte-toi pour gérer tes favoris.');
    }

    return {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      'Authorization': 'Bearer $token',
    };
  }

  // Récupérer les favoris du compte connecté.
  static Future<List<dynamic>> getFavorites() async {
    try {
      final response = await http
          .get(
            Uri.parse(ApiConfig.favoritesUrl),
            headers: await _headers(),
          )
          .timeout(_timeout);

      if (response.statusCode != 200) {
        final data = _decodeMapResponse(response);

        throw Exception(
          _errorMessage(
            data,
            'Impossible de récupérer les favoris.',
          ),
        );
      }

      return _decodeListResponse(response);
    } on TimeoutException {
      throw Exception(
        'Le serveur met trop de temps à répondre.',
      );
    } on http.ClientException {
      throw Exception(
        'Impossible de contacter le serveur.',
      );
    }
  }

  // Ajouter un cheikh ou une invocation.
  static Future<Map<String, dynamic>> addFavorite({
    required String type,
    required String itemId,
  }) async {
    if (type != 'imam' && type != 'invocation') {
      throw Exception('Type de favori invalide.');
    }

    if (itemId.trim().isEmpty) {
      throw Exception('Identifiant du favori manquant.');
    }

    try {
      final response = await http
          .post(
            Uri.parse(ApiConfig.favoritesUrl),
            headers: await _headers(),
            body: jsonEncode({
              'type': type,
              'itemId': itemId,
            }),
          )
          .timeout(_timeout);

      final data = _decodeMapResponse(response);

      if (response.statusCode != 201) {
        throw Exception(
          _errorMessage(
            data,
            'Impossible d’ajouter le favori.',
          ),
        );
      }

      final favorite = data['favorite'];

      if (favorite is! Map) {
        throw Exception(
          'Le serveur a renvoyé un favori invalide.',
        );
      }

      return Map<String, dynamic>.from(favorite);
    } on TimeoutException {
      throw Exception(
        'Le serveur met trop de temps à répondre.',
      );
    } on http.ClientException {
      throw Exception(
        'Impossible de contacter le serveur.',
      );
    }
  }

  // Retirer un favori avec son identifiant MongoDB.
  static Future<void> removeFavorite(String favoriteId) async {
    if (favoriteId.trim().isEmpty) {
      throw Exception('Identifiant du favori manquant.');
    }

    try {
      final response = await http
          .delete(
            Uri.parse('${ApiConfig.favoritesUrl}/$favoriteId'),
            headers: await _headers(),
          )
          .timeout(_timeout);

      if (response.statusCode != 200) {
        final data = _decodeMapResponse(response);

        throw Exception(
          _errorMessage(
            data,
            'Impossible de retirer le favori.',
          ),
        );
      }
    } on TimeoutException {
      throw Exception(
        'Le serveur met trop de temps à répondre.',
      );
    } on http.ClientException {
      throw Exception(
        'Impossible de contacter le serveur.',
      );
    }
  }

  // Décoder une réponse JSON qui doit être un objet.
  static Map<String, dynamic> _decodeMapResponse(
    http.Response response,
  ) {
    try {
      final decoded = jsonDecode(response.body);

      if (decoded is Map<String, dynamic>) {
        return decoded;
      }

      throw const FormatException(
        'Objet JSON attendu.',
      );
    } on FormatException {
      throw Exception(
        'Réponse invalide du serveur '
        '(HTTP ${response.statusCode}).',
      );
    }
  }

  // Décoder une réponse JSON qui doit être une liste.
  static List<dynamic> _decodeListResponse(
    http.Response response,
  ) {
    try {
      final decoded = jsonDecode(response.body);

      if (decoded is List) {
        return decoded;
      }

      throw const FormatException(
        'Liste JSON attendue.',
      );
    } on FormatException {
      throw Exception(
        'La liste des favoris reçue est invalide.',
      );
    }
  }

  // Récupérer le message d'erreur du serveur.
  static String _errorMessage(
    Map<String, dynamic> data,
    String fallback,
  ) {
    final message = data['message'];

    if (message is String && message.isNotEmpty) {
      return message;
    }

    return fallback;
  }
}
