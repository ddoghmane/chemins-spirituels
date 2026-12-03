
import 'package:flutter/material.dart';

import 'pages/imams_page.dart';
import 'pages/favorites_page.dart';
import 'pages/auth_page.dart';
import 'pages/account_page.dart';
import 'services/auth_service.dart';

void main() {
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      debugShowCheckedModeBanner: false,
      title: 'Invocations des imams',
      theme: ThemeData(
        brightness: Brightness.dark,
        scaffoldBackgroundColor: const Color(0xFF0F1A14),
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFF1B5E20),
          brightness: Brightness.dark,
        ),
        cardColor: const Color(0xFF1E2A22),
        textTheme: const TextTheme(
          titleLarge: TextStyle(
            color: Color(0xFFE0C084),
            fontWeight: FontWeight.bold,
            fontSize: 22,
          ),
          bodyMedium: TextStyle(
            color: Colors.white,
            fontSize: 16,
          ),
        ),
      ),
      home: const MainNavigation(),
    );
  }
}

class MainNavigation extends StatefulWidget {
  const MainNavigation({super.key});

  @override
  State<MainNavigation> createState() => _MainNavigationState();
}

class _MainNavigationState extends State<MainNavigation> {
  int _selectedIndex = 0;
  String? _accountEmail;

  static const Color gold = Color(0xFFE0C084);

  @override
  void initState() {
    super.initState();
    _refreshAccount();
  }

  Future<void> _refreshAccount() async {
    try {
      final connected = await AuthService.isLoggedIn();

      if (!connected) {
        if (mounted) {
          setState(() => _accountEmail = null);
        }
        return;
      }

      final user = await AuthService.me();

      if (!mounted) return;

      setState(() {
        _accountEmail = user['email']?.toString();
      });
    } catch (_) {
      if (mounted) {
        setState(() => _accountEmail = null);
      }
    }
  }

  Future<void> _openAccount() async {
    final connected = await AuthService.isLoggedIn();

    if (!mounted) return;

    final result = await Navigator.push<bool>(
      context,
      MaterialPageRoute(
        builder: (_) => connected
            ? const AccountPage()
            : const AuthPage(),
      ),
    );

    if (!mounted) return;

    await _refreshAccount();

    if (!mounted) return;

    if (result == true) {
      setState(() {
        _selectedIndex = 1;
      });
    } else if (result == false) {
      setState(() {
        _selectedIndex = 0;
      });
    }
  }

  Future<void> _openFavorites() async {
    final connected = await AuthService.isLoggedIn();

    if (!mounted) return;

    if (!connected) {
      await _openAccount();
      return;
    }

    setState(() {
      _selectedIndex = 1;
    });
  }

  void _onDestinationSelected(int index) {
    if (index == 1) {
      _openFavorites();
    } else if (index == 2) {
      _openAccount();
    } else {
      setState(() {
        _selectedIndex = 0;
      });
    }
  }

  Widget _buildAccountIndicator() {
    if (_accountEmail == null || _accountEmail!.isEmpty) {
      return const SizedBox.shrink();
    }

    return Container(
      margin: const EdgeInsets.fromLTRB(16, 8, 16, 4),
      padding: const EdgeInsets.symmetric(
        horizontal: 12,
        vertical: 8,
      ),
      decoration: BoxDecoration(
        color: const Color(0xFF1E2A22),
        borderRadius: BorderRadius.circular(20),
        border: Border.all(
          color: gold.withValues(alpha: 0.25),
        ),
      ),
      child: Row(
        children: [
          const Icon(
            Icons.account_circle,
            color: gold,
            size: 17,
          ),
          const SizedBox(width: 8),
          const Text(
            'Connecté :',
            style: TextStyle(
              color: Colors.white70,
              fontSize: 12,
            ),
          ),
          const SizedBox(width: 5),
          Expanded(
            child: Text(
              _accountEmail!,
              overflow: TextOverflow.ellipsis,
              style: const TextStyle(
                color: gold,
                fontSize: 12,
                fontWeight: FontWeight.w600,
              ),
            ),
          ),
          const Icon(
            Icons.verified,
            color: Colors.green,
            size: 15,
          ),
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Column(
        children: [
          _buildAccountIndicator(),
          Expanded(
            child: IndexedStack(
              index: _selectedIndex,
              children: const [
                ImamsPage(),
                FavoritesPage(),
              ],
            ),
          ),
        ],
      ),
      bottomNavigationBar: NavigationBar(
        backgroundColor: const Color(0xFF142019),
        indicatorColor: const Color(0xFF31563B),
        selectedIndex: _selectedIndex,
        onDestinationSelected: _onDestinationSelected,
        destinations: const [
          NavigationDestination(
            icon: Icon(Icons.menu_book_outlined),
            selectedIcon: Icon(Icons.menu_book),
            label: 'Cheikhs',
          ),
          NavigationDestination(
            icon: Icon(Icons.star_border),
            selectedIcon: Icon(Icons.star),
            label: 'Favoris',
          ),
          NavigationDestination(
            icon: Icon(Icons.person_outline),
            selectedIcon: Icon(Icons.person),
            label: 'Compte',
          ),
        ],
      ),
    );
  }
}
