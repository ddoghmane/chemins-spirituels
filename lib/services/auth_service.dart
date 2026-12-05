
import 'dart:async';
import 'dart:convert';

import 'package:flutter_secure_storage/flutter_secure_storage.dart';
import 'package:http/http.dart' as http;

import 'api_config.dart';

class AuthService {
  static const FlutterSecureStorage _storage =
      FlutterSecureStorage();

  static const String _tokenKey = 'jwt_token';
  static const Duration _timeout = Duration(seconds: 15);

  // Récupération du jeton JWT.
  static Future<String?> getToken() async {
    return _storage.read(key: _tokenKey);
  }

  // Vérification de la connexion.
  static Future<bool> isLoggedIn() async {
    final token = await getToken();
    return token != null && token.isNotEmpty;
  }

  // Connexion.
  static Future<Map<String, dynamic>> login(
    String email,
    String password,
  ) async {
    return _authenticate(
      'login',
      email,
      password,
    );
  }

  // Inscription.
  static Future<Map<String, dynamic>> register(
    String email,
    String password,
  ) async {
    return _authenticate(
      'register',
      email,
      password,
    );
  }

  // Authentification commune à la connexion et à l'inscription.
  static Future<Map<String, dynamic>> _authenticate(
    String action,
    String email,
    String password,
  ) async {
    try {
      final response = await http
          .post(
            Uri.parse('${ApiConfig.authUrl}/$action'),
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json',
            },
            body: jsonEncode({
              'email': email.trim(),
              'password': password,
            }),
          )
          .timeout(_timeout);

      final data = _decodeResponse(response);

      if (response.statusCode != 200 &&
          response.statusCode != 201) {
        throw Exception(
          _errorMessage(
            data,
            'Erreur lors de l’authentification.',
          ),
        );
      }

      final token = data['token'];

      if (token is! String || token.isEmpty) {
        throw Exception(
          'Le serveur n’a pas fourni de jeton valide.',
        );
      }

      // Enregistrement sécurisé du jeton.
      try {
        await _storage.write(
          key: _tokenKey,
          value: token,
        );
      } catch (_) {
        throw Exception(
          'Authentification réussie, mais impossible '
          'd’enregistrer le jeton sur cet appareil. '
          'Vérifie le trousseau de clés.',
        );
      }

      return data;
    } on TimeoutException {
      throw Exception(
        'Le serveur met trop de temps à répondre. Réessaie.',
      );
    } on http.ClientException {
      throw Exception(
        'Impossible de contacter le serveur. '
        'Vérifie ta connexion.',
      );
    }
  }

  // Récupération du profil utilisateur.
  static Future<Map<String, dynamic>> me() async {
    try {
      final token = await getToken();

      if (token == null || token.isEmpty) {
        throw Exception('Utilisateur non connecté.');
      }

      final response = await http
          .get(
            Uri.parse('${ApiConfig.authUrl}/me'),
            headers: {
              'Authorization': 'Bearer $token',
              'Accept': 'application/json',
            },
          )
          .timeout(_timeout);

      final data = _decodeResponse(response);

      if (response.statusCode != 200) {
        throw Exception(
          _errorMessage(
            data,
            'Impossible de récupérer le profil.',
          ),
        );
      }

      final user = data['user'];

      if (user is! Map) {
        throw Exception(
          'Les informations du profil sont invalides.',
        );
      }

      return Map<String, dynamic>.from(user);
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

  // Déconnexion et suppression du jeton local.
  static Future<void> logout() async {
    try {
      await _storage.delete(key: _tokenKey);
    } catch (_) {
      throw Exception(
        'Impossible de supprimer le jeton sécurisé. '
        'Vérifie le trousseau de clés.',
      );
    }
  }

  // Décodage sécurisé des réponses JSON.
  static Map<String, dynamic> _decodeResponse(
    http.Response response,
  ) {
    try {
      final decoded = jsonDecode(response.body);

      if (decoded is Map<String, dynamic>) {
        return decoded;
      }

      throw const FormatException(
        'Format JSON inattendu.',
      );
    } on FormatException {
      throw Exception(
        'Le serveur a renvoyé une réponse invalide '
        '(HTTP ${response.statusCode}).',
      );
    }
  }

  // Extraction du message d'erreur du serveur.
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
