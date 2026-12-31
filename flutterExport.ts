import JSZip from 'jszip';

const ICON_ASSET_PATH = '/src/assets/images/lapkut_app_icon_1798661670989.jpg';

const PUBSPEC_YAML = `name: lapkut_secret_code
description: "100% offline AES-256 encrypted message encoder and decoder with PBKDF2 key derivation."
publish_to: 'none'
version: 1.0.0+1

environment:
  sdk: '>=3.4.0 <4.0.0'

dependencies:
  flutter:
    sdk: flutter
  cryptography: ^2.7.0
  share_plus: ^10.0.2
  cupertino_icons: ^1.0.8

dev_dependencies:
  flutter_test:
    sdk: flutter
  flutter_lints: ^4.0.0
  flutter_launcher_icons: ^0.14.1

flutter_launcher_icons:
  android: "launcher_icon"
  ios: false
  image_path: "assets/images/lapkut_app_icon.jpg"
  adaptive_icon_background: "#070415"
  adaptive_icon_foreground: "assets/images/lapkut_app_icon.jpg"
  min_sdk_android: 21

flutter:
  uses-material-design: true
  assets:
    - assets/images/lapkut_app_icon.jpg
`;

const ANALYSIS_OPTIONS = `include: package:flutter_lints/flutter_lints.yaml

linter:
  rules:
    prefer_const_constructors: true
    prefer_const_literals_to_create_immutables: true
`;

const README_MD = `# LAPKUT Secret Code (Flutter Android)

A complete **100% offline** Android application built with Flutter & Material Design 3.
No server, no Firebase, no internet permission, no API keys, and no paid services required.

## Security Architecture
- **Cipher:** AES-256-GCM (Authenticated Encryption)
- **Key Derivation:** PBKDF2-HMAC-SHA256 (100,000 / 200,000 / 310,000 rounds)
- **Salt:** 16 random bytes (CSPRNG) per message
- **IV / Nonce:** 12 random bytes (CSPRNG) per message
- **Output:** Self-contained Base64 string (cross-compatible with the LAPKUT web app)

## Project Structure
\`\`\`
lib/
  main.dart                    # App entry point
  theme/app_theme.dart         # Material 3 dark neon purple & blue theme
  services/crypto_service.dart # Offline AES-256-GCM + PBKDF2 engine
  widgets/neon_card.dart       # Gradient-bordered glass container
  widgets/gradient_button.dart # Glowing neon CTA button
  screens/splash_screen.dart   # Animated brand splash screen
  screens/home_screen.dart     # Two-page shell (Encode & Decode)
  screens/encode_page.dart     # Page 1: Encrypt secret message
  screens/decode_page.dart     # Page 2: Decrypt secret code
assets/
  images/lapkut_app_icon.jpg   # App icon & splash emblem
android/
  app/build.gradle             # Android release build configuration
  app/src/main/AndroidManifest.xml # Zero internet permissions
  app/src/main/kotlin/com/lapkut/secretcode/MainActivity.kt
test/
  widget_test.dart             # Encryption round-trip & UI verification tests
\`\`\`

## How to Build Release APK
1. Ensure Flutter SDK (3.22+) is installed:
   \`\`\`bash
   flutter doctor
   \`\`\`
2. Install dependencies:
   \`\`\`bash
   flutter pub get
   \`\`\`
3. Generate Android launcher icons from \`assets/images/lapkut_app_icon.jpg\`:
   \`\`\`bash
   dart run flutter_launcher_icons
   \`\`\`
4. Run on a connected device or emulator:
   \`\`\`bash
   flutter run
   \`\`\`
5. Build the standalone offline release APK:
   \`\`\`bash
   flutter build apk --release
   \`\`\`
   Output APK: \`build/app/outputs/flutter-apk/app-release.apk\`
`;

const MAIN_DART = `import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'screens/splash_screen.dart';
import 'theme/app_theme.dart';

void main() {
  WidgetsFlutterBinding.ensureInitialized();
  SystemChrome.setSystemUIOverlayStyle(
    const SystemUiOverlayStyle(
      statusBarColor: Colors.transparent,
      statusBarIconBrightness: Brightness.light,
      systemNavigationBarColor: AppTheme.backgroundDeep,
      systemNavigationBarIconBrightness: Brightness.light,
    ),
  );
  runApp(const LapkutSecretCodeApp());
}

/// Root widget for LAPKUT Secret Code (100% Offline).
class LapkutSecretCodeApp extends StatelessWidget {
  const LapkutSecretCodeApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'LAPKUT Secret Code',
      debugShowCheckedModeBanner: false,
      themeMode: ThemeMode.dark,
      darkTheme: AppTheme.darkTheme,
      home: const SplashScreen(),
    );
  }
}
`;

const APP_THEME_DART = `import 'package:flutter/material.dart';

/// Material Design 3 dark theme with neon purple, magenta, and electric blue accents.
class AppTheme {
  AppTheme._();

  static const Color backgroundDeep = Color(0xFF060312);
  static const Color backgroundCard = Color(0xFF100A2A);
  static const Color backgroundInput = Color(0xFF09061E);

  static const Color neonMagenta = Color(0xFFE11DFF);
  static const Color neonPurple = Color(0xFF7C3AED);
  static const Color neonCyan = Color(0xFF00C2FF);
  static const Color textPrimary = Color(0xFFF5F3FF);
  static const Color textMuted = Color(0xFFB4A9D8);

  static const Color successGreen = Color(0xFF34D399);
  static const Color errorRose = Color(0xFFFB7185);

  static const LinearGradient primaryGradient = LinearGradient(
    begin: Alignment.centerLeft,
    end: Alignment.centerRight,
    colors: [neonMagenta, neonPurple, neonCyan],
  );

  static const LinearGradient borderGradient = LinearGradient(
    begin: Alignment.topLeft,
    end: Alignment.bottomRight,
    colors: [neonMagenta, neonPurple, neonCyan],
  );

  static const LinearGradient backgroundGradient = LinearGradient(
    begin: Alignment.topCenter,
    end: Alignment.bottomCenter,
    colors: [
      Color(0xFF08041A),
      Color(0xFF0E0728),
      Color(0xFF060312),
    ],
  );

  static ThemeData get darkTheme {
    final colorScheme = ColorScheme.fromSeed(
      seedColor: neonPurple,
      brightness: Brightness.dark,
      surface: backgroundCard,
      primary: neonMagenta,
      secondary: neonCyan,
      error: errorRose,
    );

    return ThemeData(
      useMaterial3: true,
      brightness: Brightness.dark,
      colorScheme: colorScheme,
      scaffoldBackgroundColor: backgroundDeep,
      textTheme: const TextTheme(
        headlineMedium: TextStyle(
          color: textPrimary,
          fontWeight: FontWeight.w800,
          letterSpacing: -0.4,
        ),
        titleMedium: TextStyle(
          color: textPrimary,
          fontWeight: FontWeight.w700,
        ),
        bodyMedium: TextStyle(
          color: textPrimary,
          height: 1.45,
        ),
        bodySmall: TextStyle(
          color: textMuted,
          height: 1.4,
        ),
      ),
      inputDecorationTheme: InputDecorationTheme(
        filled: true,
        fillColor: backgroundInput,
        hintStyle: const TextStyle(color: Color(0xFF7B6FA3)),
        contentPadding: const EdgeInsets.symmetric(horizontal: 14, vertical: 14),
        border: OutlineInputBorder(
          borderRadius: BorderRadius.circular(14),
          borderSide: BorderSide(color: neonPurple.withOpacity(0.32)),
        ),
        enabledBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(14),
          borderSide: BorderSide(color: neonPurple.withOpacity(0.28)),
        ),
        focusedBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(14),
          borderSide: const BorderSide(color: neonCyan, width: 1.3),
        ),
      ),
      snackBarTheme: SnackBarThemeData(
        backgroundColor: const Color(0xFF1A103D),
        contentTextStyle: const TextStyle(color: textPrimary),
        behavior: SnackBarBehavior.floating,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(14)),
      ),
    );
  }
}
`;

const CRYPTO_SERVICE_DART = `import 'dart:convert';
import 'dart:math';
import 'dart:typed_data';

import 'package:cryptography/cryptography.dart';

/// Exception thrown when decryption fails or inputs are invalid.
class LapkutCryptoException implements Exception {
  final String message;
  const LapkutCryptoException(this.message);

  @override
  String toString() => message;
}

/// 100% offline AES-256-GCM + PBKDF2-HMAC-SHA256 + Lossless 64-Emoji encoding service.
///
/// Payload layout before encoding:
///   [0]      Version byte (0x01)
///   [1]      PBKDF2 iteration preset (0x01 = 100k, 0x02 = 200k, 0x03 = 310k)
///   [2..17]  16-byte random salt
///   [18..29] 12-byte random IV/nonce
///   [30..]   Ciphertext + 16-byte AES-GCM authentication tag
///
/// Fully cross-compatible with the LAPKUT Secret Code web app (Emoji & legacy Base64).
class CryptoService {
  static const int _formatVersion = 0x01;
  static const int _saltLength = 16;
  static const int _ivLength = 12;
  static const int _tagLength = 16;
  static const int _headerLength = 2 + _saltLength + _ivLength; // 30 bytes
  static const String codePrefix = 'LAPKUT#';

  static const Map<int, int> _iterationPresets = {
    1: 100000,
    2: 200000,
    3: 310000,
  };

  /// Exactly 64 single-base-codepoint romantic & sparkling emojis.
  static const List<String> emojiAlphabet = [
    '💖', '💗', '💓', '💞', '💕', '💘', '💝', '💜',
    '💙', '💛', '💚', '🧡', '💟', '💌', '💋', '❤️',
    '🌹', '🌷', '🌸', '🌺', '🌻', '🌼', '💐', '😘',
    '🥰', '😍', '😊', '🤗', '😇', '🤩', '🎀', '🎁',
    '✨', '💎', '👑', '💍', '🌟', '⭐', '💫', '🌙',
    '🌈', '🦋', '🔮', '🎆', '🎇', '🎉', '🎊', '🎈',
    '🔐', '🔒', '🔓', '🔑', '🎵', '🎶', '🕊️', '🦢',
    '🍀', '🍒', '🍓', '🍫', '🧁', '🥂', '🔥', '⚡',
  ];

  static final Map<int, int> _baseCodepointToIndex = {
    for (var i = 0; i < emojiAlphabet.length; i++)
      _stripVS(emojiAlphabet[i]).runes.first: i,
  };

  static String _stripVS(String input) =>
      input.replaceAll(RegExp(r'[\\uFE0E\\uFE0F]'), '');

  final AesGcm _aesGcm = AesGcm.with256bits();
  final Random _secureRandom = Random.secure();

  Uint8List _randomBytes(int length) {
    final bytes = Uint8List(length);
    for (var i = 0; i < length; i++) {
      bytes[i] = _secureRandom.nextInt(256);
    }
    return bytes;
  }

  /// Lossless 6-bit-per-symbol encoder: real encrypted bytes -> space-separated emojis.
  String encodeBytesToEmoji(Uint8List bytes) {
    final symbols = <String>[];
    var bitBuffer = 0;
    var bitCount = 0;

    for (final byte in bytes) {
      bitBuffer = (bitBuffer << 8) | byte;
      bitCount += 8;
      while (bitCount >= 6) {
        bitCount -= 6;
        symbols.add(emojiAlphabet[(bitBuffer >> bitCount) & 0x3F]);
      }
    }
    if (bitCount > 0) {
      symbols.add(emojiAlphabet[(bitBuffer << (6 - bitCount)) & 0x3F]);
    }
    return symbols.join(' ');
  }

  /// Lossless 6-bit-per-symbol decoder: emoji string -> exact encrypted bytes.
  Uint8List decodeEmojiToBytes(String rawInput) {
    var cleaned = rawInput.trim();
    if (cleaned.toUpperCase().startsWith(codePrefix)) {
      cleaned = cleaned.substring(codePrefix.length);
    }
    cleaned = _stripVS(cleaned.replaceAll(RegExp(r'\\s+'), ''));
    final runes = cleaned.runes.toList();
    if (runes.isEmpty) {
      throw const LapkutCryptoException('Wrong Password! Unable to Decode.');
    }

    final expectedLength = (runes.length * 6) ~/ 8;
    final bytes = Uint8List(expectedLength);
    var bitBuffer = 0;
    var bitCount = 0;
    var outIndex = 0;

    for (final rune in runes) {
      final val = _baseCodepointToIndex[rune];
      if (val == null) {
        throw const LapkutCryptoException('Wrong Password! Unable to Decode.');
      }
      bitBuffer = (bitBuffer << 6) | val;
      bitCount += 6;
      if (bitCount >= 8) {
        bitCount -= 8;
        bytes[outIndex++] = (bitBuffer >> bitCount) & 0xFF;
      }
    }

    if (bitCount > 0) {
      final mask = (1 << bitCount) - 1;
      if ((bitBuffer & mask) != 0) {
        throw const LapkutCryptoException('Wrong Password! Unable to Decode.');
      }
    }
    return bytes;
  }

  bool isEmojiEncoded(String rawInput) {
    var cleaned = rawInput.trim();
    if (cleaned.toUpperCase().startsWith(codePrefix)) {
      cleaned = cleaned.substring(codePrefix.length);
    }
    cleaned = _stripVS(cleaned.replaceAll(RegExp(r'\\s+'), ''));
    if (cleaned.isEmpty) return false;
    return _baseCodepointToIndex.containsKey(cleaned.runes.first);
  }

  Future<SecretKey> _deriveKey({
    required String password,
    required Uint8List salt,
    required int iterations,
  }) async {
    final pbkdf2 = Pbkdf2(
      macAlgorithm: Hmac.sha256(),
      iterations: iterations,
      bits: 256,
    );
    return pbkdf2.deriveKeyFromPassword(
      password: password,
      nonce: salt,
    );
  }

  /// Encrypts [message] with [password] and returns a unique Emoji Code (or Base64).
  Future<String> encryptMessage({
    required String message,
    required String password,
    int preset = 1,
    bool includePrefix = false,
    bool useEmojiFormat = true,
  }) async {
    if (password.isEmpty) {
      throw const LapkutCryptoException('Please enter a password first.');
    }
    if (message.isEmpty) {
      throw const LapkutCryptoException('Please enter a secret message.');
    }

    final iterations = _iterationPresets[preset] ?? 100000;
    final salt = _randomBytes(_saltLength);
    final iv = _randomBytes(_ivLength);

    final secretKey = await _deriveKey(
      password: password,
      salt: salt,
      iterations: iterations,
    );

    final plaintext = utf8.encode(message);
    final secretBox = await _aesGcm.encrypt(
      plaintext,
      secretKey: secretKey,
      nonce: iv,
    );

    final builder = BytesBuilder(copy: false)
      ..addByte(_formatVersion)
      ..addByte(_iterationPresets.containsKey(preset) ? preset : 1)
      ..add(salt)
      ..add(iv)
      ..add(secretBox.cipherText)
      ..add(secretBox.mac.bytes);

    final payload = builder.toBytes();
    final encoded = useEmojiFormat ? encodeBytesToEmoji(payload) : base64Encode(payload);
    if (!includePrefix) return encoded;
    return useEmojiFormat ? '\$codePrefix \$encoded' : '\$codePrefix\$encoded';
  }

  /// Decrypts an Emoji Code or legacy Base64 code using [password].
  Future<String> decryptMessage({
    required String encodedCode,
    required String password,
  }) async {
    if (password.isEmpty) {
      throw const LapkutCryptoException('Please enter the password.');
    }
    if (encodedCode.trim().isEmpty) {
      throw const LapkutCryptoException('Please paste an encrypted code.');
    }

    Uint8List payload;
    try {
      if (isEmojiEncoded(encodedCode)) {
        payload = decodeEmojiToBytes(encodedCode);
      } else {
        var cleaned = encodedCode.trim().replaceAll(RegExp(r'\\s+'), '');
        if (cleaned.toUpperCase().startsWith(codePrefix)) {
          cleaned = cleaned.substring(codePrefix.length);
        }
        payload = base64Decode(base64.normalize(cleaned));
      }
    } catch (_) {
      throw const LapkutCryptoException('Wrong Password! Unable to Decode.');
    }

    if (payload.length < _headerLength + _tagLength) {
      throw const LapkutCryptoException('Wrong Password! Unable to Decode.');
    }

    final version = payload[0];
    final preset = payload[1];
    final iterations = _iterationPresets[preset];
    if (version != _formatVersion || iterations == null) {
      throw const LapkutCryptoException('Wrong Password! Unable to Decode.');
    }

    final salt = payload.sublist(2, 2 + _saltLength);
    final iv = payload.sublist(2 + _saltLength, _headerLength);
    final cipherEnd = payload.length - _tagLength;
    final cipherText = payload.sublist(_headerLength, cipherEnd);
    final macBytes = payload.sublist(cipherEnd);

    try {
      final secretKey = await _deriveKey(
        password: password,
        salt: salt,
        iterations: iterations,
      );
      final secretBox = SecretBox(
        cipherText,
        nonce: iv,
        mac: Mac(macBytes),
      );
      final clearBytes = await _aesGcm.decrypt(
        secretBox,
        secretKey: secretKey,
      );
      return utf8.decode(clearBytes);
    } catch (_) {
      throw const LapkutCryptoException('Wrong Password! Unable to Decode.');
    }
  }
}
`;

const NEON_CARD_DART = `import 'package:flutter/material.dart';
import '../theme/app_theme.dart';

/// Reusable dark glass card framed by a neon purple-to-cyan gradient border.
class NeonCard extends StatelessWidget {
  final Widget child;
  final EdgeInsetsGeometry padding;
  final double borderRadius;

  const NeonCard({
    super.key,
    required this.child,
    this.padding = const EdgeInsets.all(16),
    this.borderRadius = 20,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: BoxDecoration(
        gradient: AppTheme.borderGradient,
        borderRadius: BorderRadius.circular(borderRadius),
        boxShadow: [
          BoxShadow(
            color: AppTheme.neonMagenta.withOpacity(0.14),
            blurRadius: 20,
            offset: const Offset(-4, 6),
          ),
          BoxShadow(
            color: AppTheme.neonCyan.withOpacity(0.14),
            blurRadius: 20,
            offset: const Offset(4, 6),
          ),
        ],
      ),
      padding: const EdgeInsets.all(1.3),
      child: Container(
        padding: padding,
        decoration: BoxDecoration(
          color: AppTheme.backgroundCard.withOpacity(0.95),
          borderRadius: BorderRadius.circular(borderRadius - 1.3),
        ),
        child: child,
      ),
    );
  }
}
`;

const GRADIENT_BUTTON_DART = `import 'package:flutter/material.dart';
import '../theme/app_theme.dart';

/// Primary neon magenta-to-cyan action button with loading state.
class GradientButton extends StatelessWidget {
  final String label;
  final IconData icon;
  final VoidCallback? onPressed;
  final bool isLoading;

  const GradientButton({
    super.key,
    required this.label,
    required this.icon,
    required this.onPressed,
    this.isLoading = false,
  });

  @override
  Widget build(BuildContext context) {
    final enabled = onPressed != null && !isLoading;

    return AnimatedOpacity(
      duration: const Duration(milliseconds: 180),
      opacity: enabled ? 1.0 : 0.65,
      child: Container(
        height: 54,
        decoration: BoxDecoration(
          gradient: AppTheme.primaryGradient,
          borderRadius: BorderRadius.circular(999),
          boxShadow: [
            BoxShadow(
              color: AppTheme.neonMagenta.withOpacity(0.38),
              blurRadius: 20,
              offset: const Offset(-4, 6),
            ),
            BoxShadow(
              color: AppTheme.neonCyan.withOpacity(0.38),
              blurRadius: 20,
              offset: const Offset(4, 6),
            ),
          ],
        ),
        child: Material(
          color: Colors.transparent,
          child: InkWell(
            onTap: enabled ? onPressed : null,
            borderRadius: BorderRadius.circular(999),
            child: Padding(
              padding: const EdgeInsets.symmetric(horizontal: 20),
              child: Row(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  if (isLoading)
                    const SizedBox(
                      width: 20,
                      height: 20,
                      child: CircularProgressIndicator(
                        strokeWidth: 2.2,
                        valueColor: AlwaysStoppedAnimation<Color>(Colors.white),
                      ),
                    )
                  else
                    Icon(icon, color: Colors.white, size: 20),
                  const SizedBox(width: 10),
                  Text(
                    isLoading ? 'Processing...' : label,
                    style: const TextStyle(
                      color: Colors.white,
                      fontSize: 16,
                      fontWeight: FontWeight.w700,
                      letterSpacing: 0.2,
                    ),
                  ),
                  if (!isLoading) ...[
                    const SizedBox(width: 8),
                    const Icon(Icons.arrow_forward_rounded, color: Colors.white, size: 19),
                  ],
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }
}
`;

const SPLASH_SCREEN_DART = `import 'package:flutter/material.dart';
import '../theme/app_theme.dart';
import 'home_screen.dart';

/// Animated startup splash screen displaying the LAPKUT shield emblem.
class SplashScreen extends StatefulWidget {
  const SplashScreen({super.key});

  @override
  State<SplashScreen> createState() => _SplashScreenState();
}

class _SplashScreenState extends State<SplashScreen>
    with SingleTickerProviderStateMixin {
  late final AnimationController _controller;
  late final Animation<double> _scaleAnim;
  late final Animation<double> _fadeAnim;

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(
      vsync: this,
      duration: const Duration(milliseconds: 1100),
    );

    _scaleAnim = Tween<double>(begin: 0.84, end: 1.0).animate(
      CurvedAnimation(parent: _controller, curve: Curves.easeOutBack),
    );
    _fadeAnim = CurvedAnimation(
      parent: _controller,
      curve: Curves.easeOutCubic,
    );

    _controller.forward();
    Future<void>.delayed(const Duration(milliseconds: 1850), _goHome);
  }

  void _goHome() {
    if (!mounted) return;
    Navigator.of(context).pushReplacement(
      PageRouteBuilder(
        transitionDuration: const Duration(milliseconds: 420),
        pageBuilder: (_, __, ___) => const HomeScreen(),
        transitionsBuilder: (_, animation, __, child) {
          return FadeTransition(opacity: animation, child: child);
        },
      ),
    );
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Container(
        width: double.infinity,
        decoration: const BoxDecoration(gradient: AppTheme.backgroundGradient),
        child: SafeArea(
          child: Center(
            child: FadeTransition(
              opacity: _fadeAnim,
              child: ScaleTransition(
                scale: _scaleAnim,
                child: Column(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    Container(
                      width: 132,
                      height: 132,
                      decoration: BoxDecoration(
                        borderRadius: BorderRadius.circular(32),
                        boxShadow: [
                          BoxShadow(
                            color: AppTheme.neonMagenta.withOpacity(0.45),
                            blurRadius: 36,
                            spreadRadius: 2,
                          ),
                          BoxShadow(
                            color: AppTheme.neonCyan.withOpacity(0.35),
                            blurRadius: 36,
                            spreadRadius: 1,
                          ),
                        ],
                      ),
                      child: ClipRRect(
                        borderRadius: BorderRadius.circular(32),
                        child: Image.asset(
                          'assets/images/lapkut_app_icon.jpg',
                          fit: BoxFit.cover,
                        ),
                      ),
                    ),
                    const SizedBox(height: 24),
                    RichText(
                      text: const TextSpan(
                        style: TextStyle(
                          fontSize: 34,
                          fontWeight: FontWeight.w800,
                          fontStyle: FontStyle.italic,
                          letterSpacing: 0.6,
                        ),
                        children: [
                          TextSpan(text: 'LAP', style: TextStyle(color: Colors.white)),
                          TextSpan(text: 'KUT', style: TextStyle(color: AppTheme.neonMagenta)),
                        ],
                      ),
                    ),
                    const SizedBox(height: 4),
                    const Text(
                      'Secret Code',
                      style: TextStyle(
                        color: AppTheme.textPrimary,
                        fontSize: 18,
                        fontWeight: FontWeight.w600,
                        fontStyle: FontStyle.italic,
                      ),
                    ),
                    const SizedBox(height: 10),
                    const Text(
                      'Keep Your Message Safe · 100% Offline',
                      style: TextStyle(
                        color: AppTheme.textMuted,
                        fontSize: 13,
                      ),
                    ),
                    const SizedBox(height: 28),
                    SizedBox(
                      width: 140,
                      child: ClipRRect(
                        borderRadius: BorderRadius.circular(999),
                        child: const LinearProgressIndicator(
                          minHeight: 4,
                          backgroundColor: Color(0xFF1F1642),
                          valueColor: AlwaysStoppedAnimation<Color>(AppTheme.neonCyan),
                        ),
                      ),
                    ),
                  ],
                ),
              ),
            ),
          ),
        ),
      ),
    );
  }
}
`;

const HOME_SCREEN_DART = `import 'package:flutter/material.dart';
import '../services/crypto_service.dart';
import '../theme/app_theme.dart';
import 'decode_page.dart';
import 'encode_page.dart';

/// Main two-page shell containing only Encode and Decode pages.
class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  final CryptoService _cryptoService = CryptoService();
  int _selectedIndex = 0;

  void _switchTo(int index) {
    setState(() => _selectedIndex = index);
  }

  @override
  Widget build(BuildContext context) {
    final pages = [
      EncodePage(cryptoService: _cryptoService),
      DecodePage(cryptoService: _cryptoService),
    ];

    return Scaffold(
      body: Container(
        decoration: const BoxDecoration(gradient: AppTheme.backgroundGradient),
        child: SafeArea(
          child: Center(
            child: ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 560),
              child: Column(
                children: [
                  Padding(
                    padding: const EdgeInsets.fromLTRB(20, 14, 20, 12),
                    child: Row(
                      children: [
                        ClipRRect(
                          borderRadius: BorderRadius.circular(14),
                          child: Image.asset(
                            'assets/images/lapkut_app_icon.jpg',
                            width: 52,
                            height: 52,
                            fit: BoxFit.cover,
                          ),
                        ),
                        const SizedBox(width: 14),
                        Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            RichText(
                              text: const TextSpan(
                                style: TextStyle(
                                  fontSize: 26,
                                  fontWeight: FontWeight.w800,
                                  fontStyle: FontStyle.italic,
                                ),
                                children: [
                                  TextSpan(text: 'LAP', style: TextStyle(color: Colors.white)),
                                  TextSpan(text: 'KUT', style: TextStyle(color: AppTheme.neonMagenta)),
                                ],
                              ),
                            ),
                            const Text(
                              'Secret Code · Offline AES-256',
                              style: TextStyle(
                                color: AppTheme.textMuted,
                                fontSize: 12.5,
                              ),
                            ),
                          ],
                        ),
                      ],
                    ),
                  ),
                  // Two-page segmented switcher
                  Padding(
                    padding: const EdgeInsets.symmetric(horizontal: 20),
                    child: Container(
                      padding: const EdgeInsets.all(4),
                      decoration: BoxDecoration(
                        color: const Color(0xFF100A29),
                        borderRadius: BorderRadius.circular(999),
                        border: Border.all(color: AppTheme.neonPurple.withOpacity(0.45)),
                      ),
                      child: Row(
                        children: [
                          _buildTab(0, Icons.lock_rounded, 'Encode Message'),
                          _buildTab(1, Icons.lock_open_rounded, 'Decode Message'),
                        ],
                      ),
                    ),
                  ),
                  const SizedBox(height: 12),
                  Expanded(
                    child: AnimatedSwitcher(
                      duration: const Duration(milliseconds: 260),
                      switchInCurve: Curves.easeOutCubic,
                      switchOutCurve: Curves.easeInCubic,
                      child: KeyedSubtree(
                        key: ValueKey(_selectedIndex),
                        child: pages[_selectedIndex],
                      ),
                    ),
                  ),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildTab(int index, IconData icon, String label) {
    final isActive = _selectedIndex == index;
    return Expanded(
      child: GestureDetector(
        onTap: () => _switchTo(index),
        child: AnimatedContainer(
          duration: const Duration(milliseconds: 200),
          padding: const EdgeInsets.symmetric(vertical: 11),
          decoration: BoxDecoration(
            gradient: isActive ? AppTheme.primaryGradient : null,
            borderRadius: BorderRadius.circular(999),
          ),
          child: Row(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              Icon(
                icon,
                size: 17,
                color: isActive ? Colors.white : AppTheme.textMuted,
              ),
              const SizedBox(width: 7),
              Flexible(
                child: Text(
                  label,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: TextStyle(
                    color: isActive ? Colors.white : AppTheme.textMuted,
                    fontSize: 13.5,
                    fontWeight: isActive ? FontWeight.w700 : FontWeight.w500,
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
`;

const ENCODE_PAGE_DART = `import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:share_plus/share_plus.dart';
import '../services/crypto_service.dart';
import '../theme/app_theme.dart';
import '../widgets/gradient_button.dart';
import '../widgets/neon_card.dart';

/// Page 1: Encrypt a secret message with AES-256-GCM + PBKDF2.
class EncodePage extends StatefulWidget {
  final CryptoService cryptoService;
  const EncodePage({super.key, required this.cryptoService});

  @override
  State<EncodePage> createState() => _EncodePageState();
}

class _EncodePageState extends State<EncodePage> {
  final TextEditingController _passwordController = TextEditingController();
  final TextEditingController _messageController = TextEditingController();

  bool _obscurePassword = true;
  bool _isEncrypting = false;
  String _generatedCode = '';
  String? _errorText;

  @override
  void dispose() {
    _passwordController.dispose();
    _messageController.dispose();
    super.dispose();
  }

  Future<void> _handleGenerate() async {
    FocusScope.of(context).unfocus();
    setState(() {
      _errorText = null;
      _isEncrypting = true;
    });

    try {
      final result = await widget.cryptoService.encryptMessage(
        message: _messageController.text,
        password: _passwordController.text,
      );
      if (!mounted) return;
      setState(() => _generatedCode = result);
    } on LapkutCryptoException catch (e) {
      if (!mounted) return;
      setState(() => _errorText = e.message);
    } catch (_) {
      if (!mounted) return;
      setState(() => _errorText = 'Unable to encrypt message.');
    } finally {
      if (mounted) setState(() => _isEncrypting = false);
    }
  }

  Future<void> _handleCopy() async {
    if (_generatedCode.isEmpty) return;
    await Clipboard.setData(ClipboardData(text: _generatedCode));
    if (!mounted) return;
    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(content: Text('Encrypted code copied to clipboard.')),
    );
  }

  Future<void> _handleShare() async {
    if (_generatedCode.isEmpty) return;
    await Share.share(_generatedCode);
  }

  void _handleClear() {
    setState(() {
      _passwordController.clear();
      _messageController.clear();
      _generatedCode = '';
      _errorText = null;
    });
  }

  @override
  Widget build(BuildContext context) {
    return ListView(
      padding: const EdgeInsets.fromLTRB(20, 4, 20, 28),
      children: [
        NeonCard(
          child: Row(
            children: [
              const Icon(Icons.key_rounded, color: Colors.white, size: 24),
              const SizedBox(width: 12),
              Expanded(
                child: TextField(
                  controller: _passwordController,
                  obscureText: _obscurePassword,
                  decoration: InputDecoration(
                    labelText: 'Password',
                    hintText: 'Enter your password...',
                    suffixIcon: IconButton(
                      onPressed: () => setState(() => _obscurePassword = !_obscurePassword),
                      icon: Icon(
                        _obscurePassword ? Icons.visibility_off_rounded : Icons.visibility_rounded,
                        color: AppTheme.textMuted,
                      ),
                    ),
                  ),
                ),
              ),
            ],
          ),
        ),
        const SizedBox(height: 14),
        NeonCard(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const Row(
                children: [
                  Icon(Icons.chat_bubble_rounded, color: Colors.white, size: 20),
                  SizedBox(width: 10),
                  Text(
                    'Secret Message',
                    style: TextStyle(fontSize: 15, fontWeight: FontWeight.w700),
                  ),
                ],
              ),
              const SizedBox(height: 10),
              TextField(
                controller: _messageController,
                minLines: 3,
                maxLines: 5,
                decoration: const InputDecoration(
                  hintText: 'Type your secret message...',
                ),
              ),
            ],
          ),
        ),
        const SizedBox(height: 18),
        GradientButton(
          label: 'Generate Secure Code',
          icon: Icons.bolt_rounded,
          isLoading: _isEncrypting,
          onPressed: _handleGenerate,
        ),
        if (_errorText != null) ...[
          const SizedBox(height: 14),
          Container(
            padding: const EdgeInsets.all(14),
            decoration: BoxDecoration(
              color: AppTheme.errorRose.withOpacity(0.14),
              borderRadius: BorderRadius.circular(14),
              border: Border.all(color: AppTheme.errorRose.withOpacity(0.5)),
            ),
            child: Text(
              _errorText!,
              style: const TextStyle(color: AppTheme.errorRose, fontWeight: FontWeight.w600),
            ),
          ),
        ],
        const SizedBox(height: 18),
        NeonCard(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: [
                  Icon(
                    _generatedCode.isNotEmpty ? Icons.check_circle_rounded : Icons.qr_code_2_rounded,
                    color: _generatedCode.isNotEmpty ? AppTheme.successGreen : AppTheme.neonCyan,
                    size: 20,
                  ),
                  const SizedBox(width: 8),
                  const Text(
                    'Generated Encrypted Code',
                    style: TextStyle(fontSize: 14.5, fontWeight: FontWeight.w700),
                  ),
                ],
              ),
              const SizedBox(height: 12),
              Container(
                width: double.infinity,
                padding: const EdgeInsets.all(14),
                decoration: BoxDecoration(
                  color: AppTheme.backgroundDeep,
                  borderRadius: BorderRadius.circular(12),
                  border: Border.all(color: AppTheme.neonCyan.withOpacity(0.55)),
                ),
                child: SelectableText(
                  _generatedCode.isEmpty
                      ? 'Your Base64 encrypted code will appear here.'
                      : _generatedCode,
                  style: TextStyle(
                    color: _generatedCode.isEmpty ? AppTheme.textMuted : AppTheme.neonCyan,
                    fontFamily: 'monospace',
                    fontSize: 12.5,
                    height: 1.5,
                  ),
                ),
              ),
              const SizedBox(height: 12),
              Row(
                children: [
                  Expanded(
                    child: OutlinedButton.icon(
                      onPressed: _generatedCode.isEmpty ? null : _handleCopy,
                      icon: const Icon(Icons.copy_rounded, size: 17),
                      label: const Text('Copy'),
                    ),
                  ),
                  const SizedBox(width: 8),
                  Expanded(
                    child: OutlinedButton.icon(
                      onPressed: _generatedCode.isEmpty ? null : _handleShare,
                      icon: const Icon(Icons.share_rounded, size: 17),
                      label: const Text('Share'),
                    ),
                  ),
                  const SizedBox(width: 8),
                  Expanded(
                    child: OutlinedButton.icon(
                      onPressed: _handleClear,
                      icon: const Icon(Icons.delete_outline_rounded, size: 17),
                      label: const Text('Clear'),
                    ),
                  ),
                ],
              ),
            ],
          ),
        ),
        const SizedBox(height: 14),
        Container(
          padding: const EdgeInsets.all(14),
          decoration: BoxDecoration(
            color: const Color(0xFF120B31),
            borderRadius: BorderRadius.circular(16),
            border: Border.all(color: AppTheme.neonPurple.withOpacity(0.35)),
          ),
          child: const Row(
            children: [
              Icon(Icons.verified_user_rounded, color: AppTheme.successGreen, size: 24),
              SizedBox(width: 12),
              Expanded(
                child: Text(
                  'Encrypted offline with AES-256-GCM, random IV, and PBKDF2. Only the correct password can decode this message.',
                  style: TextStyle(color: AppTheme.textMuted, fontSize: 12.5),
                ),
              ),
            ],
          ),
        ),
      ],
    );
  }
}
`;

const DECODE_PAGE_DART = `import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import '../services/crypto_service.dart';
import '../theme/app_theme.dart';
import '../widgets/gradient_button.dart';
import '../widgets/neon_card.dart';

/// Page 2: Decrypt a Base64 encrypted code back to the original message.
class DecodePage extends StatefulWidget {
  final CryptoService cryptoService;
  const DecodePage({super.key, required this.cryptoService});

  @override
  State<DecodePage> createState() => _DecodePageState();
}

class _DecodePageState extends State<DecodePage> {
  final TextEditingController _passwordController = TextEditingController();
  final TextEditingController _codeController = TextEditingController();

  bool _obscurePassword = true;
  bool _isDecrypting = false;
  String _decodedMessage = '';
  String? _errorText;
  bool _decodedSuccess = false;

  @override
  void dispose() {
    _passwordController.dispose();
    _codeController.dispose();
    super.dispose();
  }

  Future<void> _handlePaste() async {
    final data = await Clipboard.getData(Clipboard.kTextPlain);
    if (data?.text != null && mounted) {
      setState(() {
        _codeController.text = data!.text!;
      });
    }
  }

  Future<void> _handleDecode() async {
    FocusScope.of(context).unfocus();
    setState(() {
      _errorText = null;
      _decodedMessage = '';
      _decodedSuccess = false;
      _isDecrypting = true;
    });

    try {
      final result = await widget.cryptoService.decryptMessage(
        encodedCode: _codeController.text,
        password: _passwordController.text,
      );
      if (!mounted) return;
      setState(() {
        _decodedMessage = result;
        _decodedSuccess = true;
      });
    } on LapkutCryptoException catch (e) {
      if (!mounted) return;
      setState(() => _errorText = e.message);
    } catch (_) {
      if (!mounted) return;
      setState(() => _errorText = 'Wrong Password! Unable to Decode.');
    } finally {
      if (mounted) setState(() => _isDecrypting = false);
    }
  }

  Future<void> _handleCopy() async {
    if (_decodedMessage.isEmpty) return;
    await Clipboard.setData(ClipboardData(text: _decodedMessage));
    if (!mounted) return;
    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(content: Text('Original message copied to clipboard.')),
    );
  }

  void _handleClear() {
    setState(() {
      _passwordController.clear();
      _codeController.clear();
      _decodedMessage = '';
      _errorText = null;
      _decodedSuccess = false;
    });
  }

  @override
  Widget build(BuildContext context) {
    return ListView(
      padding: const EdgeInsets.fromLTRB(20, 4, 20, 28),
      children: [
        NeonCard(
          child: Row(
            children: [
              const Icon(Icons.key_rounded, color: Colors.white, size: 24),
              const SizedBox(width: 12),
              Expanded(
                child: TextField(
                  controller: _passwordController,
                  obscureText: _obscurePassword,
                  decoration: InputDecoration(
                    labelText: 'Password',
                    hintText: 'Enter your password...',
                    suffixIcon: IconButton(
                      onPressed: () => setState(() => _obscurePassword = !_obscurePassword),
                      icon: Icon(
                        _obscurePassword ? Icons.visibility_off_rounded : Icons.visibility_rounded,
                        color: AppTheme.textMuted,
                      ),
                    ),
                  ),
                ),
              ),
            ],
          ),
        ),
        const SizedBox(height: 14),
        NeonCard(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  const Row(
                    children: [
                      Icon(Icons.qr_code_rounded, color: Colors.white, size: 20),
                      SizedBox(width: 10),
                      Text(
                        'Paste Encrypted Code',
                        style: TextStyle(fontSize: 15, fontWeight: FontWeight.w700),
                      ),
                    ],
                  ),
                  TextButton.icon(
                    onPressed: _handlePaste,
                    icon: const Icon(Icons.content_paste_rounded, size: 16),
                    label: const Text('Paste'),
                  ),
                ],
              ),
              const SizedBox(height: 6),
              TextField(
                controller: _codeController,
                minLines: 3,
                maxLines: 5,
                style: const TextStyle(fontFamily: 'monospace', fontSize: 12.5),
                decoration: const InputDecoration(
                  hintText: 'Enter or paste encrypted code here...',
                ),
              ),
            ],
          ),
        ),
        const SizedBox(height: 18),
        GradientButton(
          label: 'Decode Message',
          icon: Icons.lock_open_rounded,
          isLoading: _isDecrypting,
          onPressed: _handleDecode,
        ),
        const SizedBox(height: 18),
        NeonCard(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: [
                  Icon(
                    _decodedSuccess ? Icons.check_circle_rounded : Icons.subject_rounded,
                    color: _decodedSuccess ? AppTheme.successGreen : AppTheme.neonCyan,
                    size: 20,
                  ),
                  const SizedBox(width: 8),
                  const Text(
                    'Original Message',
                    style: TextStyle(fontSize: 14.5, fontWeight: FontWeight.w700),
                  ),
                ],
              ),
              const SizedBox(height: 12),
              Container(
                width: double.infinity,
                padding: const EdgeInsets.all(14),
                decoration: BoxDecoration(
                  color: AppTheme.backgroundDeep,
                  borderRadius: BorderRadius.circular(12),
                  border: Border.all(
                    color: _decodedSuccess
                        ? AppTheme.successGreen.withOpacity(0.6)
                        : AppTheme.neonCyan.withOpacity(0.45),
                  ),
                ),
                child: SelectableText(
                  _decodedMessage.isEmpty
                      ? 'Your decrypted message will appear here.'
                      : _decodedMessage,
                  style: TextStyle(
                    color: _decodedMessage.isEmpty ? AppTheme.textMuted : AppTheme.textPrimary,
                    fontSize: 15,
                    height: 1.5,
                  ),
                ),
              ),
              const SizedBox(height: 12),
              Row(
                children: [
                  Expanded(
                    child: OutlinedButton.icon(
                      onPressed: _decodedMessage.isEmpty ? null : _handleCopy,
                      icon: const Icon(Icons.copy_rounded, size: 17),
                      label: const Text('Copy'),
                    ),
                  ),
                  const SizedBox(width: 10),
                  Expanded(
                    child: OutlinedButton.icon(
                      onPressed: _handleClear,
                      icon: const Icon(Icons.delete_outline_rounded, size: 17),
                      label: const Text('Clear'),
                    ),
                  ),
                ],
              ),
            ],
          ),
        ),
        if (_decodedSuccess) ...[
          const SizedBox(height: 14),
          Container(
            padding: const EdgeInsets.all(14),
            decoration: BoxDecoration(
              color: AppTheme.successGreen.withOpacity(0.14),
              borderRadius: BorderRadius.circular(14),
              border: Border.all(color: AppTheme.successGreen.withOpacity(0.5)),
            ),
            child: const Row(
              children: [
                Icon(Icons.check_circle_rounded, color: AppTheme.successGreen, size: 22),
                SizedBox(width: 10),
                Expanded(
                  child: Text(
                    'Success! Your message has been revealed.',
                    style: TextStyle(
                      color: AppTheme.successGreen,
                      fontWeight: FontWeight.w600,
                    ),
                  ),
                ),
              ],
            ),
          ),
        ],
        if (_errorText != null) ...[
          const SizedBox(height: 14),
          Container(
            padding: const EdgeInsets.all(14),
            decoration: BoxDecoration(
              color: AppTheme.errorRose.withOpacity(0.14),
              borderRadius: BorderRadius.circular(14),
              border: Border.all(color: AppTheme.errorRose.withOpacity(0.52)),
            ),
            child: Row(
              children: [
                const Icon(Icons.error_rounded, color: AppTheme.errorRose, size: 22),
                const SizedBox(width: 10),
                Expanded(
                  child: Text(
                    _errorText!,
                    style: const TextStyle(
                      color: AppTheme.errorRose,
                      fontWeight: FontWeight.w600,
                    ),
                  ),
                ),
              ],
            ),
          ),
        ],
      ],
    );
  }
}
`;

const ANDROID_MANIFEST = `<manifest xmlns:android="http://schemas.android.com/apk/res/android">
    <!-- 100% OFFLINE: No INTERNET permission declared. -->
    <application
        android:label="LAPKUT Secret Code"
        android:name="\${applicationName}"
        android:icon="@mipmap/launcher_icon"
        android:allowBackup="false">
        <activity
            android:name=".MainActivity"
            android:exported="true"
            android:launchMode="singleTop"
            android:taskAffinity=""
            android:theme="@style/LaunchTheme"
            android:configChanges="orientation|keyboardHidden|keyboard|screenSize|smallestScreenSize|locale|layoutDirection|fontScale|screenLayout|density|uiMode"
            android:hardwareAccelerated="true"
            android:windowSoftInputMode="adjustResize">
            <meta-data
              android:name="io.flutter.embedding.android.NormalTheme"
              android:resource="@style/NormalTheme"
              />
            <intent-filter>
                <action android:name="android.intent.action.MAIN"/>
                <category android:name="android.intent.category.LAUNCHER"/>
            </intent-filter>
        </activity>
        <meta-data
            android:name="flutterEmbedding"
            android:value="2" />
    </application>
</manifest>
`;

const ANDROID_BUILD_GRADLE = `plugins {
    id "com.android.application"
    id "kotlin-android"
    id "dev.flutter.flutter-gradle-plugin"
}

android {
    namespace = "com.lapkut.secretcode"
    compileSdk = flutter.compileSdkVersion
    ndkVersion = flutter.ndkVersion

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_1_8
        targetCompatibility = JavaVersion.VERSION_1_8
    }

    kotlinOptions {
        jvmTarget = JavaVersion.VERSION_1_8
    }

    defaultConfig {
        applicationId = "com.lapkut.secretcode"
        minSdk = 21
        targetSdk = flutter.targetSdkVersion
        versionCode = flutter.versionCode
        versionName = flutter.versionName
    }

    buildTypes {
        release {
            // Configure your own signing config for Play Store release builds.
            signingConfig = signingConfigs.debug
            minifyEnabled false
            shrinkResources false
        }
    }
}

flutter {
    source = "../.."
}
`;

const MAIN_ACTIVITY_KT = `package com.lapkut.secretcode

import io.flutter.embedding.android.FlutterActivity

class MainActivity: FlutterActivity()
`;

const WIDGET_TEST_DART = `import 'package:flutter_test/flutter_test.dart';
import 'package:lapkut_secret_code/services/crypto_service.dart';

void main() {
  test('AES-256-GCM + PBKDF2 round-trip encrypt/decrypt', () async {
    final service = CryptoService();
    const message = 'আমি কাল আসব ❤️';
    const password = 'strong-password-123';

    final code = await service.encryptMessage(
      message: message,
      password: password,
    );
    expect(code.isNotEmpty, isTrue);

    final decoded = await service.decryptMessage(
      encodedCode: code,
      password: password,
    );
    expect(decoded, message);

    expect(
      () => service.decryptMessage(encodedCode: code, password: 'wrong-password'),
      throwsA(
        isA<LapkutCryptoException>().having(
          (e) => e.message,
          'message',
          'Wrong Password! Unable to Decode.',
        ),
      ),
    );
  });
}
`;

/**
 * Packages the complete offline Flutter Android project into a downloadable ZIP archive.
 */
export async function downloadFlutterProjectZip(): Promise<void> {
  const zip = new JSZip();

  zip.file('pubspec.yaml', PUBSPEC_YAML);
  zip.file('analysis_options.yaml', ANALYSIS_OPTIONS);
  zip.file('README.md', README_MD);
  zip.file('lib/main.dart', MAIN_DART);
  zip.file('lib/theme/app_theme.dart', APP_THEME_DART);
  zip.file('lib/services/crypto_service.dart', CRYPTO_SERVICE_DART);
  zip.file('lib/widgets/neon_card.dart', NEON_CARD_DART);
  zip.file('lib/widgets/gradient_button.dart', GRADIENT_BUTTON_DART);
  zip.file('lib/screens/splash_screen.dart', SPLASH_SCREEN_DART);
  zip.file('lib/screens/home_screen.dart', HOME_SCREEN_DART);
  zip.file('lib/screens/encode_page.dart', ENCODE_PAGE_DART);
  zip.file('lib/screens/decode_page.dart', DECODE_PAGE_DART);
  zip.file('android/app/build.gradle', ANDROID_BUILD_GRADLE);
  zip.file('android/app/src/main/AndroidManifest.xml', ANDROID_MANIFEST);
  zip.file('android/app/src/main/kotlin/com/lapkut/secretcode/MainActivity.kt', MAIN_ACTIVITY_KT);
  zip.file('test/widget_test.dart', WIDGET_TEST_DART);

  try {
    const iconResp = await fetch(ICON_ASSET_PATH);
    if (iconResp.ok) {
      const iconBlob = await iconResp.blob();
      zip.file('assets/images/lapkut_app_icon.jpg', iconBlob);
    }
  } catch {
    // Icon optional if unavailable in offline archive fetch
  }

  const blob = await zip.generateAsync({ type: 'blob' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'lapkut_secret_code_flutter.zip';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
