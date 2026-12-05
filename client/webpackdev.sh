#!/bin/sh
CMD=$(basename $0)
if [ ${CMD} == "webpackdev.sh" ]; then
    webpack --config webpack.config.js --mode development
else
    webpack --config webpack.config.js --mode production
fi
