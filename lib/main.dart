import 'package:flutter/material.dart';

import 'pages/invocation_du_jour_page.dart';
import 'pages/imams_page.dart';
import 'pages/recherche_page.dart';
import 'pages/names_of_allah_page.dart';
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
      title: 'Chemins Spirituels',
      theme: ThemeData(
        brightness: Brightness.dark,
        scaffoldBackgroundColor: const Color(0xFF0F1A14),
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFFE0C084),
          brightness: Brightness.dark,
        ),
        appBarTheme: const AppBarTheme(
          backgroundColor: Color(0xFF0F1A14),
          foregroundColor: Colors.white,
        ),
        useMaterial3: true,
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

  @override
  void initState() {
    super.initState();
    _refreshAccount();
  }

  Future<void> _refreshAccount() async {
    try {
      final loggedIn = await AuthService.isLoggedIn();

      if (!mounted) return;

      if (!loggedIn) {
        setState(() {
          _accountEmail = null;
        });
        return;
      }

      final user = await AuthService.me();

      if (!mounted) return;

      setState(() {
        _accountEmail = user['email']?.toString();
      });
    } catch (_) {
      if (!mounted) return;

      setState(() {
        _accountEmail = null;
      });
    }
  }

  void _showNavigationError(Object error) {
    if (!mounted) return;

    final message = error.toString().replaceFirst('Exception: ', '');

    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text('Erreur : $message'),
        backgroundColor: Colors.red.shade800,
      ),
    );
  }

  Future<void> _openFavorites() async {
    try {
      final loggedIn = await AuthService.isLoggedIn();

      if (!mounted) return;

      if (!loggedIn) {
        final result = await Navigator.push<bool>(
          context,
          MaterialPageRoute(builder: (_) => const AuthPage()),
        );

        await _refreshAccount();

        if (!mounted) return;

        if (result == true) {
          setState(() {
            _selectedIndex = 4;
          });
        }

        return;
      }

      setState(() {
        _selectedIndex = 4;
      });
    } catch (error) {
      _showNavigationError(error);
    }
  }

  Future<void> _openAccount() async {
    try {
      final loggedIn = await AuthService.isLoggedIn();

      if (!mounted) return;

      if (loggedIn) {
        final result = await Navigator.push<bool>(
          context,
          MaterialPageRoute(builder: (_) => const AccountPage()),
        );

        await _refreshAccount();

        if (!mounted) return;

        if (result == false) {
          setState(() {
            _selectedIndex = 0;
          });
        }

        return;
      }

      final result = await Navigator.push<bool>(
        context,
        MaterialPageRoute(builder: (_) => const AuthPage()),
      );

      await _refreshAccount();

      if (!mounted || result != true) return;

      final accountResult = await Navigator.push<bool>(
        context,
        MaterialPageRoute(builder: (_) => const AccountPage()),
      );

      await _refreshAccount();

      if (!mounted) return;

      if (accountResult == false) {
        setState(() {
          _selectedIndex = 0;
        });
      }
    } catch (error) {
      _showNavigationError(error);
    }
  }

  void _onDestinationSelected(int index) {
    if (index == 4) {
      _openFavorites();
      return;
    }

    if (index == 5) {
      _openAccount();
      return;
    }

    setState(() {
      _selectedIndex = index;
    });
  }

  Widget _buildAccountIndicator() {
    if (_accountEmail == null) {
      return const SizedBox.shrink();
    }

    return Padding(
      padding: const EdgeInsets.only(left: 16, right: 16, top: 8),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          const Icon(
            Icons.account_circle_outlined,
            color: Color(0xFFE0C084),
            size: 17,
          ),
          const SizedBox(width: 7),
          Flexible(
            child: Text(
              'Connecté : $_accountEmail',
              overflow: TextOverflow.ellipsis,
              style: const TextStyle(color: Color(0xFFE0C084), fontSize: 12),
            ),
          ),
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFF0F1A14),
      body: Column(
        children: [
          _buildAccountIndicator(),
          Expanded(
            child: IndexedStack(
              index: _selectedIndex,
              children: [
                const InvocationDuJourPage(),
                const ImamsPage(),
                const RecherchePage(),
                const NamesOfAllahPage(),

                // Une nouvelle instance est créée à chaque changement
                // de compte pour recharger les favoris correspondants.
                FavoritesPage(key: ValueKey(_accountEmail)),
              ],
            ),
          ),
        ],
      ),
      bottomNavigationBar: NavigationBar(
        backgroundColor: const Color(0xFF1E2A22),
        indicatorColor: const Color(0xFFE0C084).withValues(alpha: 0.18),
        selectedIndex: _selectedIndex,
        onDestinationSelected: _onDestinationSelected,
        destinations: const [
          NavigationDestination(
            icon: Icon(Icons.wb_sunny_outlined),
            selectedIcon: Icon(Icons.wb_sunny),
            label: "Aujourd'hui",
          ),
          NavigationDestination(
            icon: Icon(Icons.people_outline),
            selectedIcon: Icon(Icons.people),
            label: 'Cheikhs',
          ),
          NavigationDestination(
            icon: Icon(Icons.search),
            selectedIcon: Icon(Icons.search_rounded),
            label: 'Recherche',
          ),
          NavigationDestination(
            icon: Icon(Icons.auto_awesome_outlined),
            selectedIcon: Icon(Icons.auto_awesome),
            label: '99 noms',
          ),
          NavigationDestination(
            icon: Icon(Icons.star_border_rounded),
            selectedIcon: Icon(Icons.star_rounded),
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
