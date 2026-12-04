import path, { dirname } from "node:path"
import { fileURLToPath } from "node:url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

console.log({dirname: __dirname})

export default [
	{
		// entry: "./src/main.js",
		entry: "./src/index.js",
		output: {
			filename: "drawpoly3d.js",
			path: path.resolve(__dirname, "../public", "javascripts")
		},
		resolve: {
			alias: {
				'jquery-ui': 'jquery-ui-dist/jquery-ui.min.js'
			}
		}
	}
]
