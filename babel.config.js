// module.exports = function(api) {
//   api.cache(true);
//   return {
//     // presets: ['babel-preset-expo'],
//     presets: ['module:metro-react-native-babel-preset'],
//     plugins: [
//       'react-native-reanimated/plugin',
//     ],
//   };
// };

module.exports = {
  presets: ['module:metro-react-native-babel-preset'],

  // add the below line 
  plugins: ['react-native-reanimated/plugin'], 
  // this should be always last line
};
