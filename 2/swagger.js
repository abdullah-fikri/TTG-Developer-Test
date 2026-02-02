import expressJSDocSwagger from 'express-jsdoc-swagger';
import process from 'node:process';

export default function doc(app){
  const docConfig = {
    info: {
      version: '1.0.0',
      title: 'User Service API',
      description: "API for user management"
    },
    filePattern: './src/**/*.js',
    swaggerUIPath: '/api-docs',  
    baseDir: process.cwd(),     
  };
  expressJSDocSwagger(app)(docConfig);
}
