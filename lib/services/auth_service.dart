import 'dart:convert';

import 'package:flutter_secure_storage/flutter_secure_storage.dart';
import 'package:http/http.dart' as http;

import 'api_config.dart';

class AuthService {
  static const FlutterSecureStorage _storage =
      FlutterSecureStorage();

  static const String _tokenKey = 'jwt_token';

  static Future<String?> getToken() async {
    return await _storage.read(key: _tokenKey);
  }

  static Future<bool> isLoggedIn() async {
    final token = await getToken();
    return token != null && token.isNotEmpty;
  }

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

  static Future<Map<String, dynamic>> _authenticate(
    String action,
    String email,
    String password,
  ) async {
    final response = await http.post(
      Uri.parse('${ApiConfig.authUrl}/$action'),
      headers: {
        'Content-Type': 'application/json',
      },
      body: jsonEncode({
        'email': email.trim(),
        'password': password,
      }),
    ).timeout(const Duration(seconds: 15));

    final data = jsonDecode(response.body);

    if (response.statusCode != 200 &&
        response.statusCode != 201) {
      throw Exception(
        data['message'] ?? 'Erreur d’authentification.',
      );
    }

    final token = data['token'];

    if (token == null || token.toString().isEmpty) {
      throw Exception('Le serveur n’a pas fourni de jeton.');
    }

    await _storage.write(
      key: _tokenKey,
      value: token,
    );

    return Map<String, dynamic>.from(data);
  }

  static Future<Map<String, dynamic>> me() async {
    final token = await getToken();

    if (token == null) {
      throw Exception('Utilisateur non connecté.');
    }

    final response = await http.get(
      Uri.parse('${ApiConfig.authUrl}/me'),
      headers: {
        'Authorization': 'Bearer $token',
      },
    ).timeout(const Duration(seconds: 15));

    final data = jsonDecode(response.body);

    if (response.statusCode != 200) {
      throw Exception(
        data['message'] ?? 'Impossible de récupérer le profil.',
      );
    }

    return Map<String, dynamic>.from(data['user']);
  }

  static Future<void> logout() async {
    await _storage.delete(key: _tokenKey);
  }
}
