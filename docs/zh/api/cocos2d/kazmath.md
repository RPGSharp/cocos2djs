# 数学 Kazmath

源码目录：`src/cocos2d/kazmath/` · 类 6 · 函数 71 · 常量/变量 13

## 类索引

| 类 | 继承自 | 说明 |
| --- | --- | --- |
| [cc.math.AABB](#ccmathaabb) | `—` | — |
| [cc.math.Matrix3](#ccmathmatrix3) | `—` | — |
| [cc.math.Matrix4](#ccmathmatrix4) | `—` | — |
| [cc.math.Matrix4Stack](#ccmathmatrix4stack) | `—` | cc.math.Matrix4 的堆栈 |
| [cc.math.Quaternion](#ccmathquaternion) | `—` | 四元数类 |
| [cc.math.Vec3](#ccmathvec3) | `—` | 3d 矢量。 |

## `cc.math.AABB`

> 定义于 `src/cocos2d/kazmath/aabb.js`

**构造函数**：new cc.math.AABB()

**属性**

| 签名 | 说明 |
| --- | --- |
| max: `any` | 盒子最小角 |
| min: `any` | 盒子的最大角 |

**方法**

| 签名 | 说明 |
| --- | --- |
| assignFrom(aabb: `cc.math.AABB`) → `any` | 将 aabb 分配给当前 AABB 对象 |
| containsPoint(point: `cc.math.Vec3`) → `boolean` | 如果点位于指定的 AABB 内，则返回 true，否则返回 false。 |

## `cc.math.Matrix3`

> 定义于 `src/cocos2d/kazmath/mat3.js`

**构造函数**：new cc.math.Matrix3(mat3?: `cc.math.Matrix3`)

**属性**

| 签名 | 说明 |
| --- | --- |
| mat: `any` | — |

**方法**

| 签名 | 说明 |
| --- | --- |
| fill(mat3: `cc.math.Matrix3`) → `cc.math.Matrix3` | 复制矩阵。 |
| identity(pOut: `cc.math.Matrix3`) → `cc.math.Matrix3` | 将 pOut 设置为单位矩阵返回 pOut |

## `cc.math.Matrix4`

> 定义于 `src/cocos2d/kazmath/mat4.js`

**构造函数**：new cc.math.Matrix4(mat4?: `cc.math.Matrix4`)

**属性**

| 签名 | 说明 |
| --- | --- |
| mat: `any` | — |

**方法**

| 签名 | 说明 |
| --- | --- |
| assignFrom(mat4: `cc.math.Matrix4`) → `cc.math.Matrix4` | 从 mat4 中分配当前矩阵的值 |
| equals(mat4: `cc.math.Matrix4`) → `boolean` | 如果当前矩阵等于 mat4（大约），则返回 true |
| extractRotation() → `cc.math.Matrix3` | 从输入 4x4 变换中提取 3x3 旋转矩阵。 |
| fill(scalarArr: `any[]`) → `any` | 使用 16 个元素的浮点数组中的值填充 cc.math.Matrix4 结构 |
| getForwardVec3() → `cc.math.Vec3` | 从 4x4 矩阵中提取前向向量。 |
| getRightVec3() → `cc.math.Vec3` | 从 4x4 矩阵中提取正确的向量。 |
| getUpVec3() → `any` | 从矩阵中获取向上向量。 |
| identity() → `cc.math.Matrix4` | 将矩阵设置为单位值。 |
| inverse() → `cc.math.Matrix4` | 计算当前矩阵的逆矩阵。 |
| isIdentity() → `any` | 如果当前矩阵是单位矩阵，则返回 true，否则返回 false |
| multiply(mat4: `cc.math.Matrix4`) → `cc.math.Matrix4` | 当前矩阵与其他矩阵 mat4 相乘 |
| toAxisAndAngle() → `* \| {axis: cc.math.Vec3, angle: number}` | 从 4x4 变换矩阵获取旋转，并将其作为轴和角度（以弧度为单位）返回 |
| transpose() → `any` | 转置当前矩阵 |

## `cc.math.Matrix4Stack`

cc.math.Matrix4 的堆栈

> 定义于 `src/cocos2d/kazmath/gl/mat4stack.js`

**构造函数**：new cc.math.Matrix4Stack(top?: `cc.math.Matrix4`, stack?: `any[]`)

**属性**

| 签名 | 说明 |
| --- | --- |
| lastUpdated: `any` | — |
| stack: `any` | — |
| top: `any` | — |

## `cc.math.Quaternion`

四元数类

> 定义于 `src/cocos2d/kazmath/quaternion.js`

**构造函数**：new cc.math.Quaternion(x?: `number \| cc.math.Quaternion`, y?: `number`, z?: `number`, w?: `number`)

**属性**

| 签名 | 说明 |
| --- | --- |
| w: `any` | — |
| x: `any` | — |
| y: `any` | — |
| z: `any` | — |

**方法**

| 签名 | 说明 |
| --- | --- |
| add(quaternion: `cc.math.Quaternion`) → `cc.math.Quaternion` | 添加其他四元数 |
| assignFrom(quaternion: `cc.math.Quaternion`) → `cc.math.Quaternion` | 从四元数分配当前四元数值。 |
| conjugate(quaternion: `cc.math.Quaternion`) → `any` | 设置四元数与自身的共轭 |
| dot(quaternion: `any`) → `number` | 返回当前四元数和参数四元数的点积 |
| exponential() → `cc.math.Quaternion` | 返回四元数的指数，该函数未实现。 |
| identity() → `any` | 使当前四元数成为恒等四元数 |
| inverse() → `any` | 反转当前四元数的值 |
| isIdentity() → `boolean` | 如果四元数是恒等四元数，则返回 true |
| length() → `number` | 返回四元数的长度 |
| lengthSq() → `number` | 返回四元数平方的长度（防止开方） |
| multiply(quaternion: `cc.math.Quaternion`) → `cc.math.Quaternion` | 使用当前四元数乘以其他四元数。 |
| multiplyVec3(vec: `cc.math.Vec3`) → `cc.math.Vec3` | 当前四元数乘以 vec3 |
| normalize() → `cc.math.Quaternion` | 标准化四元数 |
| rotationAxis(axis: `cc.math.Vec3`, angle: `number`) → `any` | 绕轴和角度旋转四元数 |
| scale(scale: `number`) → `any` | 缩放四元数 |
| slerp(quaternion: `cc.math.Quaternion`, t: `number`) → `cc.math.Quaternion` | 与其他四元数插值 |
| toAxisAndAngle() → `{axis: cc.math.Vec3, angle: number}` | 从四元数获取旋转轴和角度 |

## `cc.math.Vec3`

3d 矢量。

> 定义于 `src/cocos2d/kazmath/vec3.js`

**构造函数**：new cc.math.Vec3(x?: `number`, y?: `number`, z?: `number`)

## 全局函数

| 签名 | 说明 |
| --- | --- |
| cc.getMat4MultiplyValue() → `any` | — |
| cc.getMat4MultiplyValueSIMD() → `any` | — |
| cc.km_mat4_stack_pop() → `any` | — |
| cc.km_mat4_stack_push() → `any` | — |
| cc.km_mat4_stack_release() → `any` | — |
| cc.kmGLFreeAll() → `any` | — |
| cc.kmGLGetMatrix() → `any` | — |
| cc.kmGLLoadIdentity() → `any` | — |
| cc.kmGLLoadMatrix() → `any` | — |
| cc.kmGLMatrixMode() → `any` | — |
| cc.kmGLMultMatrix() → `any` | — |
| cc.kmGLPopMatrix() → `any` | — |
| cc.kmGLPushMatrix() → `any` | — |
| cc.kmGLPushMatrixWitMat4() → `any` | — |
| cc.kmGLRotatef() → `any` | — |
| cc.kmGLScalef() → `any` | — |
| cc.kmGLTranslatef() → `any` | — |
| cc.kmMat4Assign() → `any` | 将 pIn 的值分配给 pOut |
| cc.kmMat4AssignSIMD() → `any` | — |
| cc.kmMat4Identity() → `Returns` | 将 pOut 设置为单位矩阵返回 pOut |
| cc.kmMat4Inverse() → `Returns` | 计算 pM 的倒数并将结果存储在 pOut 中。 |
| cc.kmMat4InverseSIMD() → `any` | — |
| cc.kmMat4LookAt() → `any` | 以与 gluLookAt() 相同的方式构建平移矩阵 |
| cc.kmMat4LookAtSIMD() → `any` | — |
| cc.kmMat4Multiply() → `any` | 将 pM1 与 pM2 相乘，将结果存储在 pOut 中，返回 pOut |
| cc.kmMat4MultiplySIMD() → `any` | — |
| cc.kmMat4OrthographicProjection() → `any` | 创建一个正交投影矩阵，如 glOrtho |
| cc.kmMat4PerspectiveProjection() → `any` | 在中创建透视投影矩阵 |
| cc.kmMat4RotationAxisAngle() → `any` | 从轴和角度构建旋转矩阵。结果存储在 pOut 中。 |
| cc.kmMat4Translation() → `any` | 构建翻译矩阵。矩阵中的所有其他元素 |
| cc.lazyInitialize() → `any` | — |
| cc.math.AABB() → `any` | 表示轴对齐边界框的结构。 |
| cc.math.AABB.assign() → `any` | 将 pIn 分配给 pOut，返回 pOut。 |
| cc.math.AABB.containsPoint() → `any` | 如果点位于指定的 AABB 内，则返回 true，返回 |
| cc.math.almostEqual() → `any` | — |
| cc.math.Matrix3.createByQuaternion() → `any` | — |
| cc.math.Matrix3.createByRotation() → `any` | — |
| cc.math.Matrix3.createByRotationX() → `any` | — |
| cc.math.Matrix3.createByRotationY() → `any` | — |
| cc.math.Matrix3.createByRotationZ() → `any` | — |
| cc.math.Matrix3.createByScale() → `any` | — |
| cc.math.Matrix3.createByTranslation() → `any` | — |
| cc.math.Matrix3.rotationAxisAngle() → `any` | — |
| cc.math.Matrix4._gaussj() → `any` | — |
| cc.math.Matrix4.createByAxisAndAngle(axis: `cc.math.Vec3`, radians: `number`, matrix?: `cc.math.Matrix4`) → `cc.math.Matrix4` | 从轴和角度构建旋转矩阵。 |
| cc.math.Matrix4.createByPitchYawRoll(pitch: `number`, yaw: `number`, roll: `number`, matrix?: `cc.math.Matrix4`) → `cc.math.Matrix4` | 根据俯仰、偏航和滚转构建旋转矩阵。结果矩阵存储在参数矩阵中并返回。 |
| cc.math.Matrix4.createByQuaternion(quaternion: `cc.math.Quaternion`, matrix?: `cc.math.Matrix4`) → `cc.math.Matrix4` | 通过四元数构建矩阵。 |
| cc.math.Matrix4.createByRotationTranslation(rotation: `cc.math.Matrix3`, translation: `cc.math.Vec3`, matrix?: `cc.math.Matrix4`) → `cc.math.Matrix4` | 使用 3x3 旋转矩阵和表示平移的 3d 向量构建 4x4 OpenGL 变换矩阵。 |
| cc.math.Matrix4.createByRotationX(radians: `number`, matrix?: `cc.math.Matrix4`) → `cc.math.Matrix4` | 构建一个X轴旋转矩阵并将其存储在matrix中，返回matrix，如果matrix为空，则创建一个新矩阵 |
| cc.math.Matrix4.createByRotationY(radians: `number`, matrix?: `cc.math.Matrix4`) → `*` | 使用绕Y轴旋转构建旋转矩阵，结果存储在矩阵中，返回矩阵。 |
| cc.math.Matrix4.createByRotationZ(radians: `number`, matrix: `cc.math.Matrix4`) → `cc.math.Matrix4` | 构建绕 Z 轴的旋转矩阵。结果矩阵存储在矩阵中。返回矩阵。 |
| cc.math.Matrix4.createByScale(x: `number`, y: `number`, z: `number`, matrix?: `cc.math.Matrix4`) → `cc.math.Matrix4` | 构建缩放矩阵 |
| cc.math.Matrix4.createByTranslation(x: `number`, y: `number`, z: `number`, matrix?: `cc.math.Matrix4`) → `cc.math.Matrix4` | 构建翻译矩阵。 |
| cc.math.Matrix4.createOrthographicProjection(left: `number`, right: `number`, bottom: `number`, top: `number`, nearVal: `number`, farVal: `number`) → `cc.math.Matrix4` | 创建一个正交投影矩阵，如 glOrtho |
| cc.math.Matrix4.createPerspectiveProjection(fovY: `number`, aspect: `number`, zNear: `number`, zFar: `number`) → `cc.math.Matrix4 \| Null` | 以与 gluPerspective 相同的方式创建透视投影矩阵 |
| cc.math.Plane() → `any` | — |
| cc.math.Plane.fromPointNormal() → `any` | — |
| cc.math.Plane.fromPoints() → `any` | — |
| cc.math.Quaternion.rotationBetweenVec3(vec1: `cc.math.Vec3`, vec2: `cc.math.Vec3`, fallback: `cc.math.Vec3`) → `cc.math.Quaternion` | — |
| cc.math.Quaternion.rotationMatrix() → `*` | 从旋转矩阵创建四元数 |
| cc.math.Quaternion.rotationYawPitchRoll() → `cc.math.Quaternion` | 从偏航、俯仰和滚动创建四元数 |
| cc.math.Ray2() → `any` | — |
| cc.math.square(s: `number`) → `any` | 返回 s 的平方（例如 s\*s） |
| cc.math.Vec2() → `any` | — |
| cc.math.Vec2.add() → `any` | — |
| cc.math.Vec2.scale() → `any` | — |
| cc.math.Vec2.subtract() → `any` | — |
| cc.math.vec3() → `any` | — |
| cc.math.Vec3.zero() → `any` | — |
| cc.math.Vec4() → `any` | — |
| cc.math.Vec4.transformArray() → `any` | — |

## 常量与变量

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| `cc.initialized` | `boolean` | — |
| `cc.math.Plane.BOTTOM` | `number` | — |
| `cc.math.Plane.FAR` | `number` | — |
| `cc.math.Plane.LEFT` | `number` | — |
| `cc.math.Plane.NEAR` | `number` | — |
| `cc.math.Plane.POINT_BEHIND_PLANE` | `number` | — |
| `cc.math.Plane.POINT_INFRONT_OF_PLANE` | `number` | — |
| `cc.math.Plane.POINT_ON_PLANE` | `number` | — |
| `cc.math.Plane.RIGHT` | `number` | — |
| `cc.math.Plane.TOP` | `number` | — |
| `cc.modelview_matrix_stack` | `cc.math.Matrix4Stack` | — |
| `cc.projection_matrix_stack` | `cc.math.Matrix4Stack` | — |
| `cc.texture_matrix_stack` | `cc.math.Matrix4Stack` | — |
