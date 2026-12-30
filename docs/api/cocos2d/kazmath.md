# Kazmath

Source: `src/cocos2d/kazmath/` · classes 6 · functions 71 · constants / vars 13

## Class Index

| Class | Extends | Description |
| --- | --- | --- |
| [cc.math.AABB](#ccmathaabb) | `—` | — |
| [cc.math.Matrix3](#ccmathmatrix3) | `—` | — |
| [cc.math.Matrix4](#ccmathmatrix4) | `—` | — |
| [cc.math.Matrix4Stack](#ccmathmatrix4stack) | `—` | The stack of cc.math.Matrix4 |
| [cc.math.Quaternion](#ccmathquaternion) | `—` | The Quaternion class |
| [cc.math.Vec3](#ccmathvec3) | `—` | A 3d vector. |

## `cc.math.AABB`

> Defined in `src/cocos2d/kazmath/aabb.js`

**Constructor**:new cc.math.AABB()

**Properties**

| Signature | Description |
| --- | --- |
| max: `any` | The min corner of the box |
| min: `any` | The max corner of the box |

**Methods**

| Signature | Description |
| --- | --- |
| assignFrom(aabb: `cc.math.AABB`) → `any` | Assigns aabb to current AABB object |
| containsPoint(point: `cc.math.Vec3`) → `boolean` | Returns true if point is in the specified AABB, returns false otherwise. |

## `cc.math.Matrix3`

> Defined in `src/cocos2d/kazmath/mat3.js`

**Constructor**:new cc.math.Matrix3(mat3?: `cc.math.Matrix3`)

**Properties**

| Signature | Description |
| --- | --- |
| mat: `any` | — |

**Methods**

| Signature | Description |
| --- | --- |
| fill(mat3: `cc.math.Matrix3`) → `cc.math.Matrix3` | Copy matrix. |
| identity(pOut: `cc.math.Matrix3`) → `cc.math.Matrix3` | Sets pOut to an identity matrix returns pOut |

## `cc.math.Matrix4`

> Defined in `src/cocos2d/kazmath/mat4.js`

**Constructor**:new cc.math.Matrix4(mat4?: `cc.math.Matrix4`)

**Properties**

| Signature | Description |
| --- | --- |
| mat: `any` | — |

**Methods**

| Signature | Description |
| --- | --- |
| assignFrom(mat4: `cc.math.Matrix4`) → `cc.math.Matrix4` | Assigns the value of current matrix from mat4 |
| equals(mat4: `cc.math.Matrix4`) → `boolean` | Returns true if current matrix equal mat4 (approximately) |
| extractRotation() → `cc.math.Matrix3` | Extract a 3x3 rotation matrix from the input 4x4 transformation. |
| fill(scalarArr: `any[]`) → `any` | Fills a cc.math.Matrix4 structure with the values from a 16 element array of floats |
| getForwardVec3() → `cc.math.Vec3` | Extract the forward vector from a 4x4 matrix. |
| getRightVec3() → `cc.math.Vec3` | Extract the right vector from a 4x4 matrix. |
| getUpVec3() → `any` | Get the up vector from a matrix. |
| identity() → `cc.math.Matrix4` | Sets matrix to identity value. |
| inverse() → `cc.math.Matrix4` | Calculates the inverse of current matrix. |
| isIdentity() → `any` | Returns true if current matrix is an identity matrix, false otherwise |
| multiply(mat4: `cc.math.Matrix4`) → `cc.math.Matrix4` | current matrix multiplies with other matrix mat4 |
| toAxisAndAngle() → `* \| {axis: cc.math.Vec3, angle: number}` | Take the rotation from a 4x4 transformation matrix, and return it as an axis and an angle (in radians) |
| transpose() → `any` | transpose the current matrix |

## `cc.math.Matrix4Stack`

The stack of cc.math.Matrix4

> Defined in `src/cocos2d/kazmath/gl/mat4stack.js`

**Constructor**:new cc.math.Matrix4Stack(top?: `cc.math.Matrix4`, stack?: `any[]`)

**Properties**

| Signature | Description |
| --- | --- |
| lastUpdated: `any` | — |
| stack: `any` | — |
| top: `any` | — |

## `cc.math.Quaternion`

The Quaternion class

> Defined in `src/cocos2d/kazmath/quaternion.js`

**Constructor**:new cc.math.Quaternion(x?: `number \| cc.math.Quaternion`, y?: `number`, z?: `number`, w?: `number`)

**Properties**

| Signature | Description |
| --- | --- |
| w: `any` | — |
| x: `any` | — |
| y: `any` | — |
| z: `any` | — |

**Methods**

| Signature | Description |
| --- | --- |
| add(quaternion: `cc.math.Quaternion`) → `cc.math.Quaternion` | Adds other quaternion |
| assignFrom(quaternion: `cc.math.Quaternion`) → `cc.math.Quaternion` | Assign current quaternion value from a quaternion. |
| conjugate(quaternion: `cc.math.Quaternion`) → `any` | Sets the conjugate of quaternion to self |
| dot(quaternion: `any`) → `number` | Returns the dot product of the current quaternion and parameter quaternion |
| exponential() → `cc.math.Quaternion` | Returns the exponential of the quaternion, this function doesn't implemented. |
| identity() → `any` | Makes the current quaternion an identity quaternion |
| inverse() → `any` | Inverses the value of current Quaternion |
| isIdentity() → `boolean` | Returns true if the quaternion is an identity quaternion |
| length() → `number` | Returns the length of the quaternion |
| lengthSq() → `number` | Returns the length of the quaternion squared (prevents a sqrt) |
| multiply(quaternion: `cc.math.Quaternion`) → `cc.math.Quaternion` | Uses current quaternion multiplies other quaternion. |
| multiplyVec3(vec: `cc.math.Vec3`) → `cc.math.Vec3` | Current quaternion multiplies a vec3 |
| normalize() → `cc.math.Quaternion` | Normalizes a quaternion |
| rotationAxis(axis: `cc.math.Vec3`, angle: `number`) → `any` | Rotates a quaternion around an axis and an angle |
| scale(scale: `number`) → `any` | Scale a quaternion |
| slerp(quaternion: `cc.math.Quaternion`, t: `number`) → `cc.math.Quaternion` | Interpolate with other quaternions |
| toAxisAndAngle() → `{axis: cc.math.Vec3, angle: number}` | Get the axis and angle of rotation from a quaternion |

## `cc.math.Vec3`

A 3d vector.

> Defined in `src/cocos2d/kazmath/vec3.js`

**Constructor**:new cc.math.Vec3(x?: `number`, y?: `number`, z?: `number`)

## Global Functions

| Signature | Description |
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
| cc.kmMat4Assign() → `any` | Assigns the value of pIn to pOut |
| cc.kmMat4AssignSIMD() → `any` | — |
| cc.kmMat4Identity() → `Returns` | Sets pOut to an identity matrix returns pOut |
| cc.kmMat4Inverse() → `Returns` | Calculates the inverse of pM and stores the result in pOut. |
| cc.kmMat4InverseSIMD() → `any` | — |
| cc.kmMat4LookAt() → `any` | Builds a translation matrix in the same way as gluLookAt() |
| cc.kmMat4LookAtSIMD() → `any` | — |
| cc.kmMat4Multiply() → `any` | Multiplies pM1 with pM2, stores the result in pOut, returns pOut |
| cc.kmMat4MultiplySIMD() → `any` | — |
| cc.kmMat4OrthographicProjection() → `any` | Creates an orthographic projection matrix like glOrtho |
| cc.kmMat4PerspectiveProjection() → `any` | Creates a perspective projection matrix in the |
| cc.kmMat4RotationAxisAngle() → `any` | Build a rotation matrix from an axis and an angle. Result is stored in pOut. |
| cc.kmMat4Translation() → `any` | Builds a translation matrix. All other elements in the matrix |
| cc.lazyInitialize() → `any` | — |
| cc.math.AABB() → `any` | A structure that represents an axis-aligned bounding box. |
| cc.math.AABB.assign() → `any` | Assigns pIn to pOut, returns pOut. |
| cc.math.AABB.containsPoint() → `any` | Returns true if point is in the specified AABB, returns |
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
| cc.math.Matrix4.createByAxisAndAngle(axis: `cc.math.Vec3`, radians: `number`, matrix?: `cc.math.Matrix4`) → `cc.math.Matrix4` | Build a rotation matrix from an axis and an angle. |
| cc.math.Matrix4.createByPitchYawRoll(pitch: `number`, yaw: `number`, roll: `number`, matrix?: `cc.math.Matrix4`) → `cc.math.Matrix4` | Builds a rotation matrix from pitch, yaw and roll. The resulting matrix is stored in parameter matrix and returns. |
| cc.math.Matrix4.createByQuaternion(quaternion: `cc.math.Quaternion`, matrix?: `cc.math.Matrix4`) → `cc.math.Matrix4` | Builds a matrix by a quaternion. |
| cc.math.Matrix4.createByRotationTranslation(rotation: `cc.math.Matrix3`, translation: `cc.math.Vec3`, matrix?: `cc.math.Matrix4`) → `cc.math.Matrix4` | Build a 4x4 OpenGL transformation matrix using a 3x3 rotation matrix, and a 3d vector representing a translation. |
| cc.math.Matrix4.createByRotationX(radians: `number`, matrix?: `cc.math.Matrix4`) → `cc.math.Matrix4` | Builds an X-axis rotation matrix and stores it in matrix, returns matrix, if matrix is null, create a new matrix |
| cc.math.Matrix4.createByRotationY(radians: `number`, matrix?: `cc.math.Matrix4`) → `*` | Builds a rotation matrix using the rotation around the Y-axis, The result is stored in matrix, matrix is returned. |
| cc.math.Matrix4.createByRotationZ(radians: `number`, matrix: `cc.math.Matrix4`) → `cc.math.Matrix4` | Builds a rotation matrix around the Z-axis. The resulting matrix is stored in matrix. matrix is returned. |
| cc.math.Matrix4.createByScale(x: `number`, y: `number`, z: `number`, matrix?: `cc.math.Matrix4`) → `cc.math.Matrix4` | Builds a scaling matrix |
| cc.math.Matrix4.createByTranslation(x: `number`, y: `number`, z: `number`, matrix?: `cc.math.Matrix4`) → `cc.math.Matrix4` | Builds a translation matrix. |
| cc.math.Matrix4.createOrthographicProjection(left: `number`, right: `number`, bottom: `number`, top: `number`, nearVal: `number`, farVal: `number`) → `cc.math.Matrix4` | Creates an orthographic projection matrix like glOrtho |
| cc.math.Matrix4.createPerspectiveProjection(fovY: `number`, aspect: `number`, zNear: `number`, zFar: `number`) → `cc.math.Matrix4 \| Null` | Creates a perspective projection matrix in the same way as gluPerspective |
| cc.math.Plane() → `any` | — |
| cc.math.Plane.fromPointNormal() → `any` | — |
| cc.math.Plane.fromPoints() → `any` | — |
| cc.math.Quaternion.rotationBetweenVec3(vec1: `cc.math.Vec3`, vec2: `cc.math.Vec3`, fallback: `cc.math.Vec3`) → `cc.math.Quaternion` | — |
| cc.math.Quaternion.rotationMatrix() → `*` | Creates a quaternion from a rotation matrix |
| cc.math.Quaternion.rotationYawPitchRoll() → `cc.math.Quaternion` | Create a quaternion from yaw, pitch and roll |
| cc.math.Ray2() → `any` | — |
| cc.math.square(s: `number`) → `any` | Returns the square of s (e.g. s\*s) |
| cc.math.Vec2() → `any` | — |
| cc.math.Vec2.add() → `any` | — |
| cc.math.Vec2.scale() → `any` | — |
| cc.math.Vec2.subtract() → `any` | — |
| cc.math.vec3() → `any` | — |
| cc.math.Vec3.zero() → `any` | — |
| cc.math.Vec4() → `any` | — |
| cc.math.Vec4.transformArray() → `any` | — |

## Constants & Variables

| Name | Type | Description |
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
