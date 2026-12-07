// Modules natifs installés comme dépendances optionnelles d'expo-router, absents du bundle JS :
// les exclure de l'autolinking évite de compiler leur C++ à chaque build Android (plusieurs minutes).
// À retirer de cette liste le jour où l'app importe l'un d'eux.
const unused = ['react-native-reanimated', 'react-native-worklets', 'react-native-gesture-handler'];

module.exports = {
  dependencies: Object.fromEntries(
    unused.map((name) => [name, { platforms: { android: null, ios: null } }]),
  ),
};
