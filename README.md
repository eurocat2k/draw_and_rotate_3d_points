# draw_and_rotate_3d_points

![screen_shot](./docs/images/drawpoint3d.png)

## Install
>**Note!** You must have latest **```NodeJS```** installed!

Get the package downloading from its source site. Extract - if archived - into a directory. Step into the directory and call **```npm i --omit=dev```** command. This shoud complete the installation of all required packages.

>**Note**: if the installation concludes with some audit issues, handle them as suggested!

If yout have got installed **```nodemon```** package, then you can run the program issuing the following command below:

```
<fullpath_of_nodemon>/nodemon ./bin/www
```

Otherwise simply call **```npm run start```** to run the application.

By default the HTTP port is hardcoded to **5001**. If you prefer other service number, then define the environment variable **```PORT```** preceeding the startup command:

```sh
PORT=<pornum> npm run start
```

## Run

Open a graphical webbrowser - as you like - and type the following **```URL```** into the location bar: **```http://localhost:<portnum>```**. If you've selected **3000** as port number, then the location should contain this url: **```http://localhost:3000```**

After the page - and the script - has loaded, the display will show a 600x600 pixels canvas (2D) and the program randomly allocates vertices in the virtual 3D space. Then starts a rendering loop which rotates each vertices and projects to the 2D canvas.

The page contains info data such as:

- number of vertices
- focal length - *how close we are watching the array of vertices* -, the smaller value represents closer viewpoint, the larger value represents farther viewpoint.
- step value will define how meny vertices will be rendered: smaller values increase the number of vertices, the bigger values decrese the number of vertices.
- Yaw,Pitch,Roll angles update as the **```cube```** of vertices rolling.

Every time the user reloads the page, most probably a new set of vertices will appear with different attributes.

**Enjoy!**

### For developers only

If you would like to modify the code, install **```webpack-cli```** - I would recommend to install as global accessible package, Then you can use the short script - ```webpack.sh``` in the **```client```**'s subdirectory to regenerate the javascript code which then called by the index page.
