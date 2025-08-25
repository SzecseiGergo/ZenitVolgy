
const config = {
  port: process.env.PORT || 8080,
  db: {
    uri: process.env.DB_URI || 'mongodb+srv://szecseigergodominik:GErgo19920315.@zenitvolgy.fqisdzw.mongodb.net/?retryWrites=true&w=majority&appName=ZenitVolgy',
  },
  jwtSecret: process.env.JWT_SECRET
};

export default config;
