// lib/pages/quiz_page.dart

import 'package:flutter/material.dart';

import '../services/quiz_service.dart';

class QuizPage extends StatefulWidget {
  const QuizPage({super.key});

  @override
  State<QuizPage> createState() => _QuizPageState();
}

class _QuizPageState extends State<QuizPage> {
  static const Color _background = Color(0xFF0F1A14);
  static const Color _card = Color(0xFF1E2A22);
  static const Color _gold = Color(0xFFE0C084);
  static const Color _green = Color(0xFF3D8056);

  QuizStartResult? _session;
  QuizAnswerResult? _answer;
  QuizFinishResult? _result;

  List<QuizCategoryData> _categories = [];

  String? _selectedDifficulty;
  String? _selectedCategory;

  int _questionIndex = 0;
  int? _selectedAnswerIndex;

  bool _loading = false;
  bool _finished = false;

  String? _error;

  Future<void> _loadCategories(String difficulty) async {
    setState(() {
      _selectedDifficulty = difficulty;
      _selectedCategory = null;
      _categories = [];
      _loading = true;
      _error = null;
    });

    try {
      final categories = await QuizService.getCategories(
        difficulty: difficulty,
      );

      if (!mounted) return;

      setState(() {
        _categories = categories;

        if (categories.isNotEmpty) {
          final allCategory = categories.where(
            (category) => category.name == 'Toutes',
          );

          _selectedCategory = allCategory.isNotEmpty
              ? allCategory.first.name
              : categories.first.name;
        }

        _loading = false;
      });
    } catch (error) {
      if (!mounted) return;

      setState(() {
        _loading = false;
        _error = error.toString();
      });
    }
  }

  Future<void> _startQuiz() async {
    final difficulty = _selectedDifficulty;
    final category = _selectedCategory;

    if (difficulty == null || category == null) {
      setState(() {
        _error = 'Choisis une catégorie pour continuer.';
      });
      return;
    }

    setState(() {
      _loading = true;
      _error = null;
      _session = null;
      _answer = null;
      _result = null;
      _questionIndex = 0;
      _selectedAnswerIndex = null;
      _finished = false;
    });

    try {
      final session = await QuizService.startQuiz(
        difficulty: difficulty,
        category: category,
      );

      if (!mounted) return;

      if (session.difficulty != difficulty) {
        throw Exception(
          'Le serveur a renvoyé un niveau différent de celui demandé.',
        );
      }

      if (session.questions.isEmpty) {
        throw Exception('Aucune question disponible pour cette catégorie.');
      }

      setState(() {
        _session = session;
        _loading = false;
      });
    } catch (error) {
      if (!mounted) return;

      setState(() {
        _loading = false;
        _error = error.toString();
      });
    }
  }

  Future<void> _selectAnswer(int selectedAnswer) async {
    if (_loading || _answer != null || _session == null) {
      return;
    }

    final question = _session!.questions[_questionIndex];

    setState(() {
      _loading = true;
      _error = null;
      _selectedAnswerIndex = selectedAnswer;
    });

    try {
      final answer = await QuizService.submitAnswer(
        sessionId: _session!.sessionId,
        sessionKey: _session!.sessionKey,
        questionId: question.id,
        selectedAnswer: selectedAnswer,
      );

      if (!mounted) return;

      setState(() {
        _answer = answer;
        _loading = false;
      });
    } catch (error) {
      if (!mounted) return;

      setState(() {
        _loading = false;
        _selectedAnswerIndex = null;
        _error = error.toString();
      });
    }
  }

  Future<void> _nextQuestion() async {
    if (_session == null || _answer == null) return;

    if (_questionIndex + 1 < _session!.questions.length) {
      setState(() {
        _questionIndex++;
        _answer = null;
        _selectedAnswerIndex = null;
        _error = null;
      });

      return;
    }

    await _finishQuiz();
  }

  Future<void> _finishQuiz() async {
    if (_session == null) return;

    setState(() {
      _loading = true;
      _error = null;
    });

    try {
      final result = await QuizService.finishQuiz(
        sessionId: _session!.sessionId,
        sessionKey: _session!.sessionKey,
      );

      if (!mounted) return;

      setState(() {
        _result = result;
        _finished = true;
        _loading = false;
      });
    } catch (error) {
      if (!mounted) return;

      setState(() {
        _loading = false;
        _error = error.toString();
      });
    }
  }

  void _backToLevels() {
    setState(() {
      _selectedDifficulty = null;
      _selectedCategory = null;
      _categories = [];
      _error = null;
      _loading = false;
    });
  }

  void _restart() {
    setState(() {
      _session = null;
      _answer = null;
      _result = null;
      _categories = [];
      _selectedDifficulty = null;
      _selectedCategory = null;
      _questionIndex = 0;
      _selectedAnswerIndex = null;
      _finished = false;
      _loading = false;
      _error = null;
    });
  }

  String _difficultyLabel(String difficulty) {
    switch (difficulty) {
      case 'debutant':
        return 'Débutant';
      case 'intermediaire':
        return 'Intermédiaire';
      case 'confirme':
        return 'Confirmé';
      default:
        return difficulty;
    }
  }

  Widget _buildLevelCard({
    required String difficulty,
    required String description,
    required IconData icon,
  }) {
    return Card(
      color: _card,
      margin: const EdgeInsets.only(bottom: 14),
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(16),
        side: BorderSide(color: _gold.withValues(alpha: 0.18)),
      ),
      child: ListTile(
        contentPadding: const EdgeInsets.all(16),
        leading: Icon(icon, color: _gold, size: 30),
        title: Text(
          _difficultyLabel(difficulty),
          style: const TextStyle(color: _gold, fontWeight: FontWeight.bold),
        ),
        subtitle: Padding(
          padding: const EdgeInsets.only(top: 5),
          child: Text(
            description,
            style: const TextStyle(color: Colors.white70),
          ),
        ),
        trailing: const Icon(Icons.arrow_forward_ios, color: _gold, size: 18),
        onTap: _loading ? null : () => _loadCategories(difficulty),
      ),
    );
  }

  Widget _buildLevelSelection() {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        const Icon(Icons.psychology, color: _gold, size: 64),
        const SizedBox(height: 16),
        const Text(
          'Quiz spirituel',
          textAlign: TextAlign.center,
          style: TextStyle(
            color: _gold,
            fontSize: 26,
            fontWeight: FontWeight.bold,
          ),
        ),
        const SizedBox(height: 8),
        const Text(
          'Teste et enrichis tes connaissances.',
          textAlign: TextAlign.center,
          style: TextStyle(color: Colors.white70),
        ),
        const SizedBox(height: 30),
        _buildLevelCard(
          difficulty: 'debutant',
          description: 'Pour découvrir et apprendre.',
          icon: Icons.eco,
        ),
        _buildLevelCard(
          difficulty: 'intermediaire',
          description: 'Pour approfondir tes connaissances.',
          icon: Icons.school,
        ),
        _buildLevelCard(
          difficulty: 'confirme',
          description: 'Pour mettre tes connaissances à l’épreuve.',
          icon: Icons.workspace_premium,
        ),
      ],
    );
  }

  Widget _buildCategoryCard(QuizCategoryData category) {
    final isSelected = _selectedCategory == category.name;
    final isAllCategory = category.name == 'Toutes';

    return Card(
      color: isSelected ? _green.withValues(alpha: 0.22) : _card,
      margin: const EdgeInsets.only(bottom: 12),
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(14),
        side: BorderSide(
          color: isSelected ? _gold : _gold.withValues(alpha: 0.18),
          width: isSelected ? 1.5 : 1,
        ),
      ),
      child: ListTile(
        contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
        leading: Icon(
          isAllCategory ? Icons.auto_awesome : Icons.menu_book,
          color: _gold,
          size: 27,
        ),
        title: Text(
          category.name,
          style: TextStyle(
            color: isSelected ? _gold : Colors.white,
            fontWeight: FontWeight.bold,
          ),
        ),
        subtitle: Padding(
          padding: const EdgeInsets.only(top: 5),
          child: Text(
            isAllCategory
                ? 'Questions mélangées de tous les thèmes'
                : '${category.questionCount} questions disponibles',
            style: const TextStyle(color: Colors.white70, fontSize: 13),
          ),
        ),
        trailing: Icon(
          isSelected ? Icons.radio_button_checked : Icons.radio_button_off,
          color: isSelected ? _gold : Colors.white38,
        ),
        onTap: () {
          setState(() {
            _selectedCategory = category.name;
            _error = null;
          });
        },
      ),
    );
  }

  Widget _buildCategorySelection() {
    final difficulty = _selectedDifficulty!;

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Align(
          alignment: Alignment.centerLeft,
          child: TextButton.icon(
            onPressed: _backToLevels,
            icon: const Icon(Icons.arrow_back, color: _gold),
            label: const Text(
              'Changer de niveau',
              style: TextStyle(color: _gold),
            ),
          ),
        ),
        const SizedBox(height: 12),
        const Icon(Icons.category_outlined, color: _gold, size: 54),
        const SizedBox(height: 16),
        const Text(
          'Choisis un thème',
          textAlign: TextAlign.center,
          style: TextStyle(
            color: _gold,
            fontSize: 25,
            fontWeight: FontWeight.bold,
          ),
        ),
        const SizedBox(height: 8),
        Text(
          'Niveau ${_difficultyLabel(difficulty)}',
          textAlign: TextAlign.center,
          style: const TextStyle(color: Colors.white70),
        ),
        const SizedBox(height: 12),
        const Text(
          'Sélectionne un thème pour personnaliser ton quiz.',
          textAlign: TextAlign.center,
          style: TextStyle(color: Colors.white70, height: 1.4),
        ),
        const SizedBox(height: 26),
        if (_categories.isEmpty) ...[
          const Icon(Icons.info_outline, color: _gold, size: 38),
          const SizedBox(height: 12),
          const Text(
            'Aucune catégorie disponible pour ce niveau pour le moment.',
            textAlign: TextAlign.center,
            style: TextStyle(color: Colors.white70, height: 1.5),
          ),
          const SizedBox(height: 18),
          OutlinedButton.icon(
            onPressed: () => _loadCategories(difficulty),
            icon: const Icon(Icons.refresh),
            label: const Text('Réessayer'),
            style: OutlinedButton.styleFrom(
              foregroundColor: _gold,
              side: const BorderSide(color: _gold),
              padding: const EdgeInsets.all(14),
            ),
          ),
        ] else ...[
          ..._categories.map(_buildCategoryCard),
          const SizedBox(height: 14),
          SizedBox(
            width: double.infinity,
            child: ElevatedButton.icon(
              onPressed: _selectedCategory == null ? null : _startQuiz,
              icon: const Icon(Icons.play_arrow),
              label: const Text(
                'Commencer le quiz',
                style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16),
              ),
              style: ElevatedButton.styleFrom(
                backgroundColor: _gold,
                foregroundColor: _background,
                disabledBackgroundColor: Colors.white24,
                disabledForegroundColor: Colors.white54,
                padding: const EdgeInsets.all(17),
                shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(12),
                ),
              ),
            ),
          ),
        ],
      ],
    );
  }

  Widget _buildQuestion() {
    final session = _session!;
    final question = session.questions[_questionIndex];
    final answer = _answer;

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Text(
              _difficultyLabel(session.difficulty),
              style: const TextStyle(color: _gold, fontWeight: FontWeight.bold),
            ),
            Text(
              'Question ${_questionIndex + 1}/${session.questions.length}',
              style: const TextStyle(color: Colors.white70),
            ),
          ],
        ),
        const SizedBox(height: 14),
        LinearProgressIndicator(
          value: (_questionIndex + 1) / session.questions.length,
          backgroundColor: Colors.white12,
          valueColor: const AlwaysStoppedAnimation<Color>(_gold),
          minHeight: 6,
          borderRadius: BorderRadius.circular(10),
        ),
        const SizedBox(height: 28),
        Text(
          question.category,
          style: const TextStyle(color: _gold, fontSize: 13),
        ),
        const SizedBox(height: 12),
        Text(
          question.question,
          style: const TextStyle(
            color: Colors.white,
            fontSize: 21,
            fontWeight: FontWeight.bold,
            height: 1.4,
          ),
        ),
        const SizedBox(height: 24),
        ...List.generate(question.options.length, (index) {
          final isCorrect = answer?.correctAnswer == index;
          final isSelected = _selectedAnswerIndex == index;

          Color borderColor = Colors.white24;
          Color backgroundColor = _card;

          if (answer != null && isCorrect) {
            borderColor = _green;
            backgroundColor = _green.withValues(alpha: 0.22);
          } else if (answer != null && isSelected && !isCorrect) {
            borderColor = Colors.redAccent;
            backgroundColor = Colors.redAccent.withValues(alpha: 0.12);
          }

          return Container(
            margin: const EdgeInsets.only(bottom: 12),
            decoration: BoxDecoration(
              color: backgroundColor,
              borderRadius: BorderRadius.circular(12),
              border: Border.all(color: borderColor),
            ),
            child: ListTile(
              title: Text(
                question.options[index],
                style: const TextStyle(color: Colors.white),
              ),
              leading: CircleAvatar(
                backgroundColor: Colors.white10,
                child: Text(
                  String.fromCharCode(65 + index),
                  style: const TextStyle(color: _gold),
                ),
              ),
              trailing: answer == null
                  ? null
                  : isCorrect
                  ? const Icon(Icons.check_circle, color: Colors.greenAccent)
                  : isSelected
                  ? const Icon(Icons.cancel, color: Colors.redAccent)
                  : null,
              onTap: answer == null && !_loading
                  ? () => _selectAnswer(index)
                  : null,
            ),
          );
        }),
        if (answer != null) ...[
          const SizedBox(height: 12),
          Container(
            padding: const EdgeInsets.all(16),
            decoration: BoxDecoration(
              color: answer.isCorrect
                  ? _green.withValues(alpha: 0.18)
                  : Colors.redAccent.withValues(alpha: 0.12),
              borderRadius: BorderRadius.circular(14),
              border: Border.all(
                color: answer.isCorrect ? _green : Colors.redAccent,
              ),
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  answer.isCorrect ? 'Bonne réponse !' : 'Pas tout à fait.',
                  style: TextStyle(
                    color: answer.isCorrect
                        ? Colors.greenAccent
                        : Colors.orangeAccent,
                    fontWeight: FontWeight.bold,
                    fontSize: 17,
                  ),
                ),
                const SizedBox(height: 10),
                Text(
                  answer.explanation,
                  style: const TextStyle(color: Colors.white, height: 1.5),
                ),
                if (answer.reference.isNotEmpty) ...[
                  const SizedBox(height: 10),
                  Text(
                    'Référence : ${answer.reference}',
                    style: const TextStyle(color: _gold, fontSize: 13),
                  ),
                ],
              ],
            ),
          ),
          const SizedBox(height: 20),
          ElevatedButton(
            onPressed: _loading ? null : _nextQuestion,
            style: ElevatedButton.styleFrom(
              backgroundColor: _gold,
              foregroundColor: _background,
              padding: const EdgeInsets.all(16),
            ),
            child: Text(
              _questionIndex + 1 == session.questions.length
                  ? 'Voir mon résultat'
                  : 'Question suivante',
            ),
          ),
        ],
      ],
    );
  }

  Widget _buildResult() {
    final result = _result!;

    return Column(
      children: [
        const Icon(Icons.emoji_events, color: _gold, size: 76),
        const SizedBox(height: 18),
        const Text(
          'Quiz terminé !',
          style: TextStyle(
            color: _gold,
            fontSize: 27,
            fontWeight: FontWeight.bold,
          ),
        ),
        const SizedBox(height: 24),
        Text(
          '${result.score}/10',
          style: const TextStyle(
            color: Colors.white,
            fontSize: 52,
            fontWeight: FontWeight.bold,
          ),
        ),
        const SizedBox(height: 10),
        Text(
          '${result.correctAnswers} bonnes réponses sur ${result.totalQuestions}',
          style: const TextStyle(color: Colors.white70),
        ),
        const SizedBox(height: 24),
        Text(
          result.message,
          textAlign: TextAlign.center,
          style: const TextStyle(color: _gold, fontSize: 15),
        ),
        const SizedBox(height: 30),
        SizedBox(
          width: double.infinity,
          child: ElevatedButton(
            onPressed: _restart,
            style: ElevatedButton.styleFrom(
              backgroundColor: _gold,
              foregroundColor: _background,
              padding: const EdgeInsets.all(16),
            ),
            child: const Text('Rejouer'),
          ),
        ),
        TextButton(
          onPressed: () => Navigator.pop(context),
          child: const Text(
            'Retour à l’accueil',
            style: TextStyle(color: Colors.white70),
          ),
        ),
      ],
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: _background,
      appBar: AppBar(
        backgroundColor: _background,
        foregroundColor: _gold,
        title: const Text('Quiz spirituel'),
        centerTitle: true,
      ),
      body: SafeArea(
        child: Center(
          child: SingleChildScrollView(
            padding: const EdgeInsets.all(20),
            child: ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 520),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  if (_error != null) ...[
                    Container(
                      padding: const EdgeInsets.all(12),
                      margin: const EdgeInsets.only(bottom: 16),
                      decoration: BoxDecoration(
                        color: Colors.redAccent.withValues(alpha: 0.12),
                        borderRadius: BorderRadius.circular(10),
                      ),
                      child: Text(
                        _error!,
                        style: const TextStyle(color: Colors.redAccent),
                      ),
                    ),
                  ],
                  if (_loading)
                    const Padding(
                      padding: EdgeInsets.all(24),
                      child: Center(
                        child: CircularProgressIndicator(color: _gold),
                      ),
                    )
                  else if (_finished)
                    _buildResult()
                  else if (_session == null)
                    _selectedDifficulty == null
                        ? _buildLevelSelection()
                        : _buildCategorySelection()
                  else
                    _buildQuestion(),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }
}
