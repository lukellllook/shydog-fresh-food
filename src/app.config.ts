export default defineAppConfig({
  pages: [
    'pages/index/index',
    'pages/calculator/index',
    'pages/dogs/index',
    'pages/dog-detail/index',
    'pages/dog-edit/index',
    'pages/settings/index',
  ],
  window: {
    backgroundTextStyle: 'dark',
    backgroundColor: '#FFF9F2',
    navigationBarBackgroundColor: '#FFF9F2',
    navigationBarTitleText: '羞狗鮮食',
    navigationBarTextStyle: 'black',
    navigationStyle: 'custom',
  },
})
