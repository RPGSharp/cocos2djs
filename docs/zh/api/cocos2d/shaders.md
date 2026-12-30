# 着色器 Shaders

源码目录：`src/cocos2d/shaders/` · 类 2 · 函数 20 · 常量/变量 28

## 类索引

| 类 | 继承自 | 说明 |
| --- | --- | --- |
| [cc.GLProgram](#ccglprogram) | `cc.Class` | 实现WebGL程序的类 |
| [cc.shaderCache](#ccshadercache) | `—` | cc.shaderCache 是一个单例对象，用于存储管理 GL 着色器 |

## `cc.GLProgram`

实现WebGL程序的类

> 继承自 `cc.Class` · 定义于 `src/cocos2d/shaders/CCGLProgram.js`

**构造函数**：new cc.GLProgram()

**方法**

| 签名 | 说明 |
| --- | --- |
| addAttribute(attributeName: `string`, index: `number`) → `any` | 它将向着色器添加一个新属性 |
| ctor(vShaderFileName: `string`, fShaderFileName: `string`, glContext: `any`) → `cc.GLProgram` | 创建 cc.GLProgram 对象 |
| destroyProgram() → `any` | 销毁程序 |
| fragmentShaderLog() → `string` | 返回fragmentShader错误日志 |
| getFragmentShaderLog() → `string` | 返回fragmentShader错误日志 |
| getProgram() → `WebGLProgram` | 获取WebGLProgram对象 |
| getProgramLog() → `string` | 返回程序错误日志 |
| getUniformLocationForName(name: `string`) → `number` | 调用检索此着色器程序的命名统一位置。 |
| getUniformMVPMatrix() → `WebGLUniformLocation` | 得到统一的MVP矩阵 |
| getUniformSampler() → `WebGLUniformLocation` | 获得统一的采样器 |
| getVertexShaderLog() → `string` | 返回vertexShader错误日志 |
| init(vShaderFilename: `string`, fShaderFileName: `string`) → `boolean` | 使用带有文件名内容的顶点和片段初始化 CCGLProgram |
| initWithString(vertShaderStr: `string`, fragShaderStr: `string`) → `boolean` | 使用顶点和带有字符串的片段初始化 cc.GLProgram |
| initWithVertexShaderByteArray(vertShaderStr: `string`, fragShaderStr: `string`) → `boolean` | 使用顶点和带有字符串的片段初始化 cc.GLProgram |
| initWithVertexShaderFilename(vShaderFilename: `string`, fShaderFileName: `string`) → `boolean` | 使用带有文件名内容的顶点和片段初始化 CCGLProgram |
| link() → `boolean` | 链接 glProgram |
| programLog() → `string` | 返回程序错误日志 |
| reset() → `any` | 重新加载所有着色器，此功能是为android设计的 |
| setUniformForModelViewAndProjectionMatrixWithMat4() → `any` | — |
| setUniformForModelViewProjectionMatrix() → `any` | 如果 MVP 制服上的 MVP 矩阵与之前对同一着色器程序的调用不同，则将更新 MVP 矩阵。 |
| setUniformForModelViewProjectionMatrixWithMat4(swapMat4: `any`) → `any` | — |
| setUniformLocationF32() → `any` | — |
| setUniformLocationI32(location: `WebGLUniformLocation \| string`, i1: `number`) → `any` | 仅当值与同一着色器程序的先前调用不同时，才调用 glUniform1i。 |
| setUniformLocationWith1f(location: `WebGLUniformLocation \| string`, f1: `number`) → `any` | 仅当值与同一着色器程序的先前调用不同时，才调用 glUniform1f。 |
| setUniformLocationWith1i(location: `WebGLUniformLocation \| string`, i1: `number`) → `any` | 仅当值与同一着色器程序的先前调用不同时，才调用 glUniform1i。 |
| setUniformLocationWith2f(location: `WebGLUniformLocation \| string`, f1: `number`, f2: `number`) → `any` | 仅当值与同一着色器程序的先前调用不同时，才调用 glUniform2f。 |
| setUniformLocationWith2fv(location: `WebGLUniformLocation \| string`, floatArray: `Float32Array`) → `any` | 调用 glUniform2fv |
| setUniformLocationWith2i(location: `WebGLUniformLocation \| string`, i1: `number`, i2: `number`) → `any` | 仅当值与同一着色器程序的先前调用不同时，才调用 glUniform2i。 |
| setUniformLocationWith2iv(location: `WebGLUniformLocation \| string`, intArray: `Int32Array`, numberOfArrays: `number`) → `any` | 调用 glUniform2iv |
| setUniformLocationWith3f(location: `WebGLUniformLocation \| string`, f1: `number`, f2: `number`, f3: `number`) → `any` | 仅当值与同一着色器程序的先前调用不同时，才调用 glUniform3f。 |
| setUniformLocationWith3fv(location: `WebGLUniformLocation \| string`, floatArray: `Float32Array`) → `any` | 调用 glUniform3fv |
| setUniformLocationWith3i(location: `WebGLUniformLocation \| string`, i1: `number`, i2: `number`, i3: `number`) → `any` | 仅当值与同一着色器程序的先前调用不同时，才调用 glUniform3i。 |
| setUniformLocationWith3iv(location: `WebGLUniformLocation \| string`, intArray: `Int32Array`) → `any` | 调用 glUniform3iv |
| setUniformLocationWith4f(location: `WebGLUniformLocation \| string`, f1: `number`, f2: `number`, f3: `number`, f4: `number`) → `any` | 仅当值与同一着色器程序的先前调用不同时，才调用 glUniform4f。 |
| setUniformLocationWith4fv(location: `WebGLUniformLocation \| string`, floatArray: `Float32Array`) → `any` | 调用 glUniform4fv |
| setUniformLocationWith4i(location: `WebGLUniformLocation \| string`, i1: `number`, i2: `number`, i3: `number`, i4: `number`) → `any` | 仅当值与同一着色器程序的先前调用不同时，才调用 glUniform4i。 |
| setUniformLocationWith4iv(location: `WebGLUniformLocation \| string`, intArray: `Int32Array`) → `any` | 调用 glUniform4iv |
| setUniformLocationWithMatrix2fv(location: `WebGLUniformLocation \| string`, matrixArray: `Float32Array`) → `any` | 调用 glUniformMatrix2fv |
| setUniformLocationWithMatrix3fv(location: `WebGLUniformLocation \| string`, matrixArray: `Float32Array`) → `any` | 调用 glUniformMatrix3fv |
| setUniformLocationWithMatrix4fv(location: `WebGLUniformLocation \| string`, matrixArray: `Float32Array`) → `any` | 调用 glUniformMatrix4fv |
| setUniformsForBuiltins() → `any` | 如果内置制服与之前对该同一着色器程序的调用不同，将更新内置制服。 |
| updateUniforms() → `any` | 它将创建 4 种制服： |
| use() → `any` | 它将调用 glUseProgram() |
| vertexShaderLog() → `string` | 返回vertexShader错误日志 |

## `cc.shaderCache`

cc.shaderCache 是一个单例对象，用于存储管理 GL 着色器

> 定义于 `src/cocos2d/shaders/CCShaderCache.js`

**属性**

| 签名 | 说明 |
| --- | --- |
| TYPE_MAX: `number` | — |
| TYPE_POSITION_COLOR: `number` | — |
| TYPE_POSITION_LENGTH_TEXTURECOLOR: `number` | — |
| TYPE_POSITION_TEXTURE: `number` | — |
| TYPE_POSITION_TEXTURE_A8COLOR: `number` | — |
| TYPE_POSITION_TEXTURE_UCOLOR: `number` | — |
| TYPE_POSITION_TEXTURECOLOR: `number` | — |
| TYPE_POSITION_TEXTURECOLOR_ALPHATEST: `number` | — |
| TYPE_POSITION_UCOLOR: `number` | — |
| TYPE_SPRITE_POSITION_COLOR: `number` | — |
| TYPE_SPRITE_POSITION_TEXTURECOLOR: `number` | — |
| TYPE_SPRITE_POSITION_TEXTURECOLOR_ALPHATEST: `number` | — |
| TYPE_SPRITE_POSITION_TEXTURECOLOR_GRAY: `number` | — |

**方法**

| 签名 | 说明 |
| --- | --- |
| addProgram(program: `cc.GLProgram`, key: `string`) → `any` | 将 CCGLProgram 添加到给定名称的缓存中 |
| getProgram(shaderName: `string`) → `cc.GLProgram` | 返回着色器名称的 GL 程序 |
| loadDefaultShaders() → `any` | 加载默认着色器 |
| programForKey(key: `string`) → `any` | 返回给定键的 GL 程序 |
| reloadDefaultShaders() → `any` | 重新加载默认着色器 |

## 全局函数

| 签名 | 说明 |
| --- | --- |
| cc.glBindTexture2D(textureId: `cc.Texture2D`) → `any` | 如果纹理尚未绑定，则会绑定它。 |
| cc.glBindTexture2DN(textureUnit: `number`, textureId: `cc.Texture2D`) → `any` | 如果纹理尚未绑定到给定单元，则会绑定它。 |
| cc.glBindVAO(vaoId: `number`) → `any` | 如果顶点数组尚未绑定，则会绑定它。 |
| cc.glBlendFunc(sfactor: `number`, dfactor: `number`) → `any` | 如果尚未使用混合功能，则使用它。 |
| cc.glBlendFuncForParticle(sfactor: `number`, dfactor: `number`) → `any` | — |
| cc.glBlendResetToCache() → `any` | 如果您使用 glBlendFuncSeparate() 或 glBlendEquation()，则将混合模式重置回缓存状态。 |
| cc.glDeleteProgram(program: `WebGLProgram`) → `any` | 删除 GL 程序。如果它是正在使用的那个，它就会失效。 |
| cc.glDeleteTexture(textureId: `WebGLTexture`) → `any` | 它将删除给定的纹理。如果纹理被绑定，它将使缓存失效。 |
| cc.glDeleteTextureN(textureUnit: `number`, textureId: `WebGLTexture`) → `any` | 它将删除给定的纹理。如果纹理被绑定，它将使给定纹理单元的缓存无效。 |
| cc.glEnable(flags: `number`) → `any` | 它将启用/禁用服务器端 GL 状态。 |
| cc.glInvalidateStateCache() → `any` | 使 GL 状态缓存无效。 |
| cc.GLProgram._isHighpSupported() → `any` | — |
| cc.GLProgram.create(vShaderFileName: `string`, fShaderFileName: `string`) → `cc.GLProgram` | 创建 cc.GLProgram 对象 **已弃用**：从 v3.0 开始，请使用 new cc.GLProgram(vShaderFileName, fShaderFileName) 代替 |
| cc.GLProgramState() → `any` | — |
| cc.GLProgramState.getOrCreateWithGLProgram() → `any` | — |
| cc.glUseProgram(program: `WebGLProgram`) → `any` | 如果程序与当前程序不同，则使用 GL 程序。 |
| cc.setBlending(sfactor: `number`, dfactor: `number`) → `any` | — |
| cc.setProgram(node: `cc.Node`, program: `cc.GLProgram`) → `any` | — |
| cc.setProjectionMatrixDirty() → `any` | 将投影矩阵设置为脏 |
| cc.UniformValue() → `any` | — |

## 常量与变量

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| `cc._blendingDest` | `number` | — |
| `cc._blendingSource` | `number` | — |
| `cc._currentBoundTexture` | `any[]` | — |
| `cc._currentProjectionMatrix` | `number` | \*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\* |
| `cc._currentShaderProgram` | `number` | — |
| `cc._GLServerState` | `number` | — |
| `cc._uVAO` | `number` | — |
| `cc.GLProgramState._cache` | `any` | — |
| `cc.MAX_ACTIVETEXTURE` | `number` | — |
| `cc.SHADER_POSITION_COLOR_FRAG` | `string` | — |
| `cc.SHADER_POSITION_COLOR_LENGTH_TEXTURE_FRAG` | `string` | — |
| `cc.SHADER_POSITION_COLOR_LENGTH_TEXTURE_VERT` | `string` | — |
| `cc.SHADER_POSITION_COLOR_VERT` | `string` | — |
| `cc.SHADER_POSITION_TEXTURE_A8COLOR_FRAG` | `string` | — |
| `cc.SHADER_POSITION_TEXTURE_A8COLOR_VERT` | `string` | — |
| `cc.SHADER_POSITION_TEXTURE_COLOR_ALPHATEST_FRAG` | `string` | — |
| `cc.SHADER_POSITION_TEXTURE_COLOR_FRAG` | `string` | — |
| `cc.SHADER_POSITION_TEXTURE_COLOR_VERT` | `string` | — |
| `cc.SHADER_POSITION_TEXTURE_FRAG` | `string` | — |
| `cc.SHADER_POSITION_TEXTURE_UCOLOR_FRAG` | `string` | — |
| `cc.SHADER_POSITION_TEXTURE_UCOLOR_VERT` | `string` | — |
| `cc.SHADER_POSITION_TEXTURE_VERT` | `string` | — |
| `cc.SHADER_POSITION_UCOLOR_FRAG` | `string` | — |
| `cc.SHADER_POSITION_UCOLOR_VERT` | `string` | — |
| `cc.SHADER_SPRITE_POSITION_COLOR_VERT` | `string` | — |
| `cc.SHADER_SPRITE_POSITION_TEXTURE_COLOR_GRAY_FRAG` | `string` | — |
| `cc.SHADER_SPRITE_POSITION_TEXTURE_COLOR_VERT` | `string` | — |
| `cc.SHADEREX_SWITCHMASK_FRAG` | `string` | — |
