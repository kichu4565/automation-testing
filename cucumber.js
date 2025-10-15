// require('ts-node').register({
//     transpileOnly:true
// })

const path = require('path')

module.exports={
    default:{
        requireModule:['ts-node/register/transpile-only'],
        require:[
            //it tells cucumber where to find Ts file is located
            path.resolve(__dirname, 'src/steps/**/*.ts'),
            path.resolve(__dirname, 'src/setup/**/*.ts')
        ],

        //it tells cucumber where to find Feature file is located
        paths:[path.resolve(__dirname, 'src/features/**/*.feature')],
        format: ['progress'],
        // retry:2,
        // parallel:2
    }
}
