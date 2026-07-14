const path = require('path')
const HtmlWebpackPlugin = require('html-webpack-plugin')

module.exports = {
    mode: 'development',
    entry: './src/main.js',
    output: {
        filename: '[name].[contenthash].js',
        path: path.resolve(__dirname, 'dist'),
        clean: true
    },
    plugins: [
        new HtmlWebpackPlugin({
            template: './index.html',
            favicon: './src/images/logo.png'
        })
    ],

    module: {
        rules: [
            {
                test: /\.scss$/,
                use: ['style-loader', 'css-loader', 'sass-loader']
            },
            {
                test: /\.(woff|woff2|eot|ttf|otf)$/,
                type: 'asset/resource'
            },
            {
                test: /\.(png|jpg|jpeg|gif|svg)$/,
                type: 'asset/resource'
            },
            {
                test: /\.(mp3|wav|ogg)$/,
                type: 'asset/resource'
            }
        ]
    },
    devServer: {
        static: path.resolve(__dirname, 'dist'),
        open: true,   // сам откроет браузер
        hot: true,    // обновление без полной перезагрузки
        port: 3000
    }
}
