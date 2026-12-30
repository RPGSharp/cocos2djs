# Shaders

Source: `src/cocos2d/shaders/` · classes 2 · functions 20 · constants / vars 28

## Class Index

| Class | Extends | Description |
| --- | --- | --- |
| [cc.GLProgram](#ccglprogram) | `cc.Class` | Class that implements a WebGL program |
| [cc.shaderCache](#ccshadercache) | `—` | cc.shaderCache is a singleton object that stores manages GL shaders |

## `cc.GLProgram`

Class that implements a WebGL program

> Inherits from `cc.Class` · Defined in `src/cocos2d/shaders/CCGLProgram.js`

**Constructor**:new cc.GLProgram()

**Methods**

| Signature | Description |
| --- | --- |
| addAttribute(attributeName: `string`, index: `number`) → `any` | It will add a new attribute to the shader |
| ctor(vShaderFileName: `string`, fShaderFileName: `string`, glContext: `any`) → `cc.GLProgram` | Create a cc.GLProgram object |
| destroyProgram() → `any` | destroy program |
| fragmentShaderLog() → `string` | returns the fragmentShader error log |
| getFragmentShaderLog() → `string` | returns the fragmentShader error log |
| getProgram() → `WebGLProgram` | get WebGLProgram object |
| getProgramLog() → `string` | returns the program error log |
| getUniformLocationForName(name: `string`) → `number` | calls retrieves the named uniform location for this shader program. |
| getUniformMVPMatrix() → `WebGLUniformLocation` | get uniform MVP matrix |
| getUniformSampler() → `WebGLUniformLocation` | get uniform sampler |
| getVertexShaderLog() → `string` | returns the vertexShader error log |
| init(vShaderFilename: `string`, fShaderFileName: `string`) → `boolean` | Initializes the CCGLProgram with a vertex and fragment with contents of filenames |
| initWithString(vertShaderStr: `string`, fragShaderStr: `string`) → `boolean` | Initializes the cc.GLProgram with a vertex and fragment with string |
| initWithVertexShaderByteArray(vertShaderStr: `string`, fragShaderStr: `string`) → `boolean` | Initializes the cc.GLProgram with a vertex and fragment with string |
| initWithVertexShaderFilename(vShaderFilename: `string`, fShaderFileName: `string`) → `boolean` | Initializes the CCGLProgram with a vertex and fragment with contents of filenames |
| link() → `boolean` | links the glProgram |
| programLog() → `string` | returns the program error log |
| reset() → `any` | reload all shaders, this function is designed for android |
| setUniformForModelViewAndProjectionMatrixWithMat4() → `any` | — |
| setUniformForModelViewProjectionMatrix() → `any` | will update the MVP matrix on the MVP uniform if it is different than the previous call for this same shader program. |
| setUniformForModelViewProjectionMatrixWithMat4(swapMat4: `any`) → `any` | — |
| setUniformLocationF32() → `any` | — |
| setUniformLocationI32(location: `WebGLUniformLocation \| string`, i1: `number`) → `any` | calls glUniform1i only if the values are different than the previous call for this same shader program. |
| setUniformLocationWith1f(location: `WebGLUniformLocation \| string`, f1: `number`) → `any` | calls glUniform1f only if the values are different than the previous call for this same shader program. |
| setUniformLocationWith1i(location: `WebGLUniformLocation \| string`, i1: `number`) → `any` | calls glUniform1i only if the values are different than the previous call for this same shader program. |
| setUniformLocationWith2f(location: `WebGLUniformLocation \| string`, f1: `number`, f2: `number`) → `any` | calls glUniform2f only if the values are different than the previous call for this same shader program. |
| setUniformLocationWith2fv(location: `WebGLUniformLocation \| string`, floatArray: `Float32Array`) → `any` | calls glUniform2fv |
| setUniformLocationWith2i(location: `WebGLUniformLocation \| string`, i1: `number`, i2: `number`) → `any` | calls glUniform2i only if the values are different than the previous call for this same shader program. |
| setUniformLocationWith2iv(location: `WebGLUniformLocation \| string`, intArray: `Int32Array`, numberOfArrays: `number`) → `any` | calls glUniform2iv |
| setUniformLocationWith3f(location: `WebGLUniformLocation \| string`, f1: `number`, f2: `number`, f3: `number`) → `any` | calls glUniform3f only if the values are different than the previous call for this same shader program. |
| setUniformLocationWith3fv(location: `WebGLUniformLocation \| string`, floatArray: `Float32Array`) → `any` | calls glUniform3fv |
| setUniformLocationWith3i(location: `WebGLUniformLocation \| string`, i1: `number`, i2: `number`, i3: `number`) → `any` | calls glUniform3i only if the values are different than the previous call for this same shader program. |
| setUniformLocationWith3iv(location: `WebGLUniformLocation \| string`, intArray: `Int32Array`) → `any` | calls glUniform3iv |
| setUniformLocationWith4f(location: `WebGLUniformLocation \| string`, f1: `number`, f2: `number`, f3: `number`, f4: `number`) → `any` | calls glUniform4f only if the values are different than the previous call for this same shader program. |
| setUniformLocationWith4fv(location: `WebGLUniformLocation \| string`, floatArray: `Float32Array`) → `any` | calls glUniform4fv |
| setUniformLocationWith4i(location: `WebGLUniformLocation \| string`, i1: `number`, i2: `number`, i3: `number`, i4: `number`) → `any` | calls glUniform4i only if the values are different than the previous call for this same shader program. |
| setUniformLocationWith4iv(location: `WebGLUniformLocation \| string`, intArray: `Int32Array`) → `any` | calls glUniform4iv |
| setUniformLocationWithMatrix2fv(location: `WebGLUniformLocation \| string`, matrixArray: `Float32Array`) → `any` | calls glUniformMatrix2fv |
| setUniformLocationWithMatrix3fv(location: `WebGLUniformLocation \| string`, matrixArray: `Float32Array`) → `any` | calls glUniformMatrix3fv |
| setUniformLocationWithMatrix4fv(location: `WebGLUniformLocation \| string`, matrixArray: `Float32Array`) → `any` | calls glUniformMatrix4fv |
| setUniformsForBuiltins() → `any` | will update the builtin uniforms if they are different than the previous call for this same shader program. |
| updateUniforms() → `any` | It will create 4 uniforms: |
| use() → `any` | it will call glUseProgram() |
| vertexShaderLog() → `string` | returns the vertexShader error log |

## `cc.shaderCache`

cc.shaderCache is a singleton object that stores manages GL shaders

> Defined in `src/cocos2d/shaders/CCShaderCache.js`

**Properties**

| Signature | Description |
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

**Methods**

| Signature | Description |
| --- | --- |
| addProgram(program: `cc.GLProgram`, key: `string`) → `any` | adds a CCGLProgram to the cache for a given name |
| getProgram(shaderName: `string`) → `cc.GLProgram` | returns a GL program for a shader name |
| loadDefaultShaders() → `any` | loads the default shaders |
| programForKey(key: `string`) → `any` | returns a GL program for a given key |
| reloadDefaultShaders() → `any` | reload the default shaders |

## Global Functions

| Signature | Description |
| --- | --- |
| cc.glBindTexture2D(textureId: `cc.Texture2D`) → `any` | If the texture is not already bound, it binds it. |
| cc.glBindTexture2DN(textureUnit: `number`, textureId: `cc.Texture2D`) → `any` | If the texture is not already bound to a given unit, it binds it. |
| cc.glBindVAO(vaoId: `number`) → `any` | If the vertex array is not already bound, it binds it. |
| cc.glBlendFunc(sfactor: `number`, dfactor: `number`) → `any` | Uses a blending function in case it not already used. |
| cc.glBlendFuncForParticle(sfactor: `number`, dfactor: `number`) → `any` | — |
| cc.glBlendResetToCache() → `any` | Resets the blending mode back to the cached state in case you used glBlendFuncSeparate() or glBlendEquation(). |
| cc.glDeleteProgram(program: `WebGLProgram`) → `any` | Deletes the GL program. If it is the one that is being used, it invalidates it. |
| cc.glDeleteTexture(textureId: `WebGLTexture`) → `any` | It will delete a given texture. If the texture was bound, it will invalidate the cached. |
| cc.glDeleteTextureN(textureUnit: `number`, textureId: `WebGLTexture`) → `any` | It will delete a given texture. If the texture was bound, it will invalidate the cached for the given texture unit. |
| cc.glEnable(flags: `number`) → `any` | It will enable / disable the server side GL states. |
| cc.glInvalidateStateCache() → `any` | Invalidates the GL state cache. |
| cc.GLProgram._isHighpSupported() → `any` | — |
| cc.GLProgram.create(vShaderFileName: `string`, fShaderFileName: `string`) → `cc.GLProgram` | Create a cc.GLProgram object **Deprecated**:since v3.0, please use new cc.GLProgram(vShaderFileName, fShaderFileName) instead |
| cc.GLProgramState() → `any` | — |
| cc.GLProgramState.getOrCreateWithGLProgram() → `any` | — |
| cc.glUseProgram(program: `WebGLProgram`) → `any` | Uses the GL program in case program is different than the current one. |
| cc.setBlending(sfactor: `number`, dfactor: `number`) → `any` | — |
| cc.setProgram(node: `cc.Node`, program: `cc.GLProgram`) → `any` | — |
| cc.setProjectionMatrixDirty() → `any` | sets the projection matrix as dirty |
| cc.UniformValue() → `any` | — |

## Constants & Variables

| Name | Type | Description |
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
