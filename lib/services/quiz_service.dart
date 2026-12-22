// lib/services/quiz_service.dart

import 'dart:convert';

import 'package:http/http.dart' as http;

import 'api_config.dart';
import 'auth_service.dart';

class QuizCategoryData {
  final String name;
  final int questionCount;

  const QuizCategoryData({required this.name, required this.questionCount});

  factory QuizCategoryData.fromJson(Map<String, dynamic> json) {
    return QuizCategoryData(
      name: json['name']?.toString() ?? '',
      questionCount: int.tryParse(json['questionCount']?.toString() ?? '') ?? 0,
    );
  }
}

class QuizQuestionData {
  final String id;
  final String question;
  final List<String> options;
  final String category;
  final String difficulty;

  const QuizQuestionData({
    required this.id,
    required this.question,
    required this.options,
    required this.category,
    required this.difficulty,
  });

  factory QuizQuestionData.fromJson(Map<String, dynamic> json) {
    return QuizQuestionData(
      id: json['id']?.toString() ?? '',
      question: json['question']?.toString() ?? '',
      options: (json['options'] as List<dynamic>? ?? [])
          .map((option) => option.toString())
          .toList(),
      category: json['category']?.toString() ?? '',
      difficulty: json['difficulty']?.toString() ?? '',
    );
  }
}

class QuizStartResult {
  final String sessionId;
  final String sessionKey;
  final String difficulty;
  final String category;
  final int totalQuestions;
  final List<QuizQuestionData> questions;

  const QuizStartResult({
    required this.sessionId,
    required this.sessionKey,
    required this.difficulty,
    required this.category,
    required this.totalQuestions,
    required this.questions,
  });

  factory QuizStartResult.fromJson(Map<String, dynamic> json) {
    return QuizStartResult(
      sessionId: json['sessionId']?.toString() ?? '',
      sessionKey: json['sessionKey']?.toString() ?? '',
      difficulty: json['difficulty']?.toString() ?? '',
      category: json['category']?.toString() ?? 'Toutes',
      totalQuestions: json['totalQuestions'] as int? ?? 10,
      questions: (json['questions'] as List<dynamic>? ?? [])
          .map(
            (question) => QuizQuestionData.fromJson(
              Map<String, dynamic>.from(question as Map),
            ),
          )
          .toList(),
    );
  }
}

class QuizAnswerResult {
  final bool isCorrect;
  final int correctAnswer;
  final String explanation;
  final String reference;
  final int currentQuestion;
  final int totalQuestions;
  final bool completed;
  final int correctAnswers;

  const QuizAnswerResult({
    required this.isCorrect,
    required this.correctAnswer,
    required this.explanation,
    required this.reference,
    required this.currentQuestion,
    required this.totalQuestions,
    required this.completed,
    required this.correctAnswers,
  });

  factory QuizAnswerResult.fromJson(Map<String, dynamic> json) {
    return QuizAnswerResult(
      isCorrect: json['isCorrect'] as bool? ?? false,
      correctAnswer: json['correctAnswer'] as int? ?? 0,
      explanation: json['explanation']?.toString() ?? '',
      reference: json['reference']?.toString() ?? '',
      currentQuestion: json['currentQuestion'] as int? ?? 0,
      totalQuestions: json['totalQuestions'] as int? ?? 10,
      completed: json['completed'] as bool? ?? false,
      correctAnswers: json['correctAnswers'] as int? ?? 0,
    );
  }
}

class QuizFinishResult {
  final int score;
  final int totalQuestions;
  final int correctAnswers;
  final bool saved;
  final String message;

  const QuizFinishResult({
    required this.score,
    required this.totalQuestions,
    required this.correctAnswers,
    required this.saved,
    required this.message,
  });

  factory QuizFinishResult.fromJson(Map<String, dynamic> json) {
    return QuizFinishResult(
      score: json['score'] as int? ?? 0,
      totalQuestions: json['totalQuestions'] as int? ?? 10,
      correctAnswers: json['correctAnswers'] as int? ?? 0,
      saved: json['saved'] as bool? ?? false,
      message: json['message']?.toString() ?? '',
    );
  }
}

class QuizService {
  static const Duration _timeout = Duration(seconds: 15);

  static Map<String, String> get _jsonHeaders {
    return {'Content-Type': 'application/json', 'Accept': 'application/json'};
  }

  static Map<String, dynamic> _decodeResponse(http.Response response) {
    final dynamic decoded = jsonDecode(response.body);

    if (decoded is Map<String, dynamic>) {
      return decoded;
    }

    throw Exception('La réponse du serveur est invalide.');
  }

  static void _checkResponse(http.Response response) {
    if (response.statusCode >= 200 && response.statusCode < 300) {
      return;
    }

    String message = 'Une erreur est survenue.';

    try {
      final Map<String, dynamic> data = _decodeResponse(response);

      message =
          data['message']?.toString() ?? data['error']?.toString() ?? message;
    } catch (_) {
      // On conserve le message générique si la réponse n'est pas du JSON.
    }

    throw Exception(message);
  }

  static Future<List<QuizCategoryData>> getCategories({
    required String difficulty,
  }) async {
    final uri = Uri.parse('${ApiConfig.quizUrl}/categories')
        .replace(queryParameters: {'difficulty': difficulty});

    try {
      final response = await http
          .get(uri, headers: _jsonHeaders)
          .timeout(_timeout);

      _checkResponse(response);

      final data = _decodeResponse(response);
      final categories = data['categories'] as List<dynamic>? ?? [];

      return categories
          .map(
            (category) => QuizCategoryData.fromJson(
              Map<String, dynamic>.from(category as Map),
            ),
          )
          .where((category) => category.name.isNotEmpty)
          .toList();
    } catch (error) {
      throw _handleError(error);
    }
  }

  static Future<QuizStartResult> startQuiz({
    required String difficulty,
    required String category,
  }) async {
    final uri = Uri.parse('${ApiConfig.quizUrl}/start');

    try {
      final response = await http
          .post(
            uri,
            headers: _jsonHeaders,
            body: jsonEncode({'difficulty': difficulty, 'category': category}),
          )
          .timeout(_timeout);

      _checkResponse(response);

      return QuizStartResult.fromJson(_decodeResponse(response));
    } catch (error) {
      throw _handleError(error);
    }
  }

  static Future<QuizAnswerResult> submitAnswer({
    required String sessionId,
    required String sessionKey,
    required String questionId,
    required int selectedAnswer,
  }) async {
    final uri = Uri.parse('${ApiConfig.quizUrl}/$sessionId/answer');

    try {
      final response = await http
          .post(
            uri,
            headers: {..._jsonHeaders, 'X-Quiz-Session-Key': sessionKey},
            body: jsonEncode({
              'questionId': questionId,
              'selectedAnswer': selectedAnswer,
            }),
          )
          .timeout(_timeout);

      _checkResponse(response);

      return QuizAnswerResult.fromJson(_decodeResponse(response));
    } catch (error) {
      throw _handleError(error);
    }
  }

  static Future<QuizFinishResult> finishQuiz({
    required String sessionId,
    required String sessionKey,
  }) async {
    final uri = Uri.parse('${ApiConfig.quizUrl}/$sessionId/finish');

    try {
      final token = await AuthService.getToken();

      final headers = {..._jsonHeaders, 'X-Quiz-Session-Key': sessionKey};

      if (token != null && token.isNotEmpty) {
        headers['Authorization'] = 'Bearer $token';
      }

      final response = await http.post(uri, headers: headers).timeout(_timeout);

      _checkResponse(response);

      return QuizFinishResult.fromJson(_decodeResponse(response));
    } catch (error) {
      throw _handleError(error);
    }
  }

  static Future<List<Map<String, dynamic>>> getHistory() async {
    final uri = Uri.parse('${ApiConfig.quizUrl}/history');

    try {
      final token = await AuthService.getToken();

      if (token == null || token.isEmpty) {
        throw Exception('Connecte-toi pour consulter ton historique.');
      }

      final response = await http
          .get(
            uri,
            headers: {..._jsonHeaders, 'Authorization': 'Bearer $token'},
          )
          .timeout(_timeout);

      _checkResponse(response);

      final data = _decodeResponse(response);
      final attempts = data['attempts'] as List<dynamic>? ?? [];

      return attempts
          .map((attempt) => Map<String, dynamic>.from(attempt as Map))
          .toList();
    } catch (error) {
      throw _handleError(error);
    }
  }

  static Exception _handleError(Object error) {
    if (error is Exception) {
      return error;
    }

    return Exception(
      'Impossible de communiquer avec le serveur. Vérifie ta connexion.',
    );
  }
}
