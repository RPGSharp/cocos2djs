# 粒子 Particle

源码目录：`src/cocos2d/particle/` · 类 20 · 函数 18 · 常量/变量 14

## 类索引

| 类 | 继承自 | 说明 |
| --- | --- | --- |
| [cc.Particle](#ccparticle) | `—` | 包含每个粒子值的结构 |
| [cc.Particle.ModeA](#ccparticlemodea) | `—` | 模式A：重力、方向、径向加速度、切向加速度 |
| [cc.Particle.ModeB](#ccparticlemodeb) | `—` | 模式B：半径模式 |
| [cc.ParticleBatchNode](#ccparticlebatchnode) | `cc.ParticleSystem` | — |
| [cc.ParticleExplosion](#ccparticleexplosion) | `cc.ParticleSystem` | 爆炸粒子系统 |
| [cc.ParticleFire](#ccparticlefire) | `cc.ParticleSystem` | 火粒子系统 |
| [cc.ParticleFireworks](#ccparticlefireworks) | `cc.ParticleSystem` | 烟花粒子系统 |
| [cc.ParticleFlower](#ccparticleflower) | `cc.ParticleSystem` | 花粒子系统 |
| [cc.ParticleGalaxy](#ccparticlegalaxy) | `cc.ParticleSystem` | 星系粒子系统 |
| [cc.ParticleMeteor](#ccparticlemeteor) | `cc.ParticleSystem` | 流星粒子系统 |
| [cc.ParticleRain](#ccparticlerain) | `cc.ParticleSystem` | 雨粒子系统 |
| [cc.ParticleSmoke](#ccparticlesmoke) | `cc.ParticleSystem` | 烟雾粒子系统 |
| [cc.ParticleSnow](#ccparticlesnow) | `cc.ParticleSystem` | 雪粒子系统 |
| [cc.ParticleSpiral](#ccparticlespiral) | `cc.ParticleSystem` | 螺旋粒子系统 |
| [cc.ParticleSun](#ccparticlesun) | `cc.ParticleSystem` | 太阳粒子系统 |
| [cc.ParticleSystem](#ccparticlesystem) | `cc.Node` | — |
| [cc.ParticleSystem.ModeA](#ccparticlesystemmodea) | `—` | 模式A：重力、方向、径向加速度、切向加速度 |
| [cc.ParticleSystem.ModeB](#ccparticlesystemmodeb) | `—` | 模式B：半径模式 |
| [cc.PNGReader](#ccpngreader) | `—` | png 文件阅读器 |
| [cc.tiffReader](#cctiffreader) | `—` | cc.tiffReader 是一个单例对象，它是一个 tiff 文件阅读器，它可以解析字节数组以绘制到画布中 |

## `cc.Particle`

包含每个粒子值的结构

> 定义于 `src/cocos2d/particle/CCParticleSystem.js`

**构造函数**：new cc.Particle(pos?: `cc.Point`, startPos?: `cc.Point`, color?: `cc.Color`, deltaColor?: `cc.Color`, size?: `cc.Size`, deltaSize?: `cc.Size`, rotation?: `number`, deltaRotation?: `number`, timeToLive?: `number`, atlasIndex?: `number`, modeA?: `cc.Particle.ModeA`, modeB?: `cc.Particle.ModeA`)

**属性**

| 签名 | 说明 |
| --- | --- |
| atlasIndex: `any` | — |
| color: `any` | — |
| deltaColor: `any` | — |
| deltaRotation: `any` | — |
| deltaSize: `any` | — |
| drawPos: `any` | — |
| isChangeColor: `any` | — |
| modeA: `any` | — |
| modeB: `any` | — |
| pos: `any` | — |
| rotation: `any` | — |
| size: `any` | — |
| startPos: `any` | — |
| timeToLive: `any` | — |

## `cc.Particle.ModeA`

模式A：重力、方向、径向加速度、切向加速度

> 定义于 `src/cocos2d/particle/CCParticleSystem.js`

**构造函数**：new cc.Particle.ModeA(dir: `cc.Point`, radialAccel: `number`, tangentialAccel: `number`)

**属性**

| 签名 | 说明 |
| --- | --- |
| dir: `any` | — |
| radialAccel: `any` | — |
| tangentialAccel: `any` | — |

## `cc.Particle.ModeB`

模式B：半径模式

> 定义于 `src/cocos2d/particle/CCParticleSystem.js`

**构造函数**：new cc.Particle.ModeB(angle: `number`, degreesPerSecond: `number`, radius: `number`, deltaRadius: `number`)

**属性**

| 签名 | 说明 |
| --- | --- |
| angle: `any` | — |
| degreesPerSecond: `any` | — |
| deltaRadius: `any` | — |
| radius: `any` | — |

## `cc.ParticleBatchNode`

> 继承自 `cc.ParticleSystem` · 定义于 `src/cocos2d/particle/CCParticleBatchNode.js`

**构造函数**：new cc.ParticleBatchNode(fileImage: `string \| cc.Texture2D`, capacity: `number`)

**属性**

| 签名 | 说明 |
| --- | --- |
| texture: `cc.Texture2D \| HTMLImageElement \| HTMLCanvasElement` | 使用的纹理 |
| textureAtlas: `cc.TextureAtlas` | 用于绘制四边形的纹理图集 |

**方法**

| 签名 | 说明 |
| --- | --- |
| addChild(child?: `any`, zOrder?: `any`, tag?: `any`) → `any` | 将子级添加到 cc.ParticleBatchNode |
| ctor(fileImage?: `any`, capacity?: `any`) → `any` | 使用磁盘上的文件名（有关支持的格式列表，请参阅 cc.Texture2D 类）、粒子容量来初始化粒子系统 |
| disableParticle(particleIndex: `number`) → `any` | 通过将 0'd 四边形插入纹理图集中来禁用粒子 |
| getBlendFunc() → `cc.BlendFunc` | 返回用于纹理的混合函数 |
| getTexture() → `cc.Texture2D` | 返回使用的纹理 |
| getTextureAtlas() → `cc.TextureAtlas` | 返回用于绘制四边形的纹理图集 |
| init(fileImage?: `any`, capacity?: `any`) → `any` | 使用磁盘上的文件名（有关支持的格式列表，请参阅 cc.Texture2D 类）、粒子容量来初始化粒子系统 |
| initWithFile(fileImage?: `any`, capacity?: `any`) → `any` | 使用磁盘上的文件名（有关支持的格式列表，请参阅 cc.Texture2D 类）、粒子容量来初始化粒子系统 |
| initWithTexture(texture: `cc.Texture2D \| HTMLImageElement \| HTMLCanvasElement`, capacity: `number`) → `boolean` | 使用 cc.Texture2D 初始化粒子系统，粒子容量 |
| insertChild(pSystem: `cc.ParticleSystem`, index: `number`) → `any` | 将子项插入 cc.ParticleBatchNode |
| removeAllChildren(doCleanup?: `boolean`) → `any` | — |
| removeChild(child?: `any`, cleanup?: `any`) → `any` | — |
| removeChildAtIndex(index: `number`, doCleanup: `boolean`) → `any` | — |
| reorderChild(child?: `any`, zOrder?: `any`) → `any` | 重新排序将在此函数中完成，不会对粒子进行“惰性”重新排序 |
| setBlendFunc(src?: `any`, dst?: `any`) → `any` | 设置用于纹理的混合函数 |
| setTexture(texture: `cc.Texture2D`) → `any` | 设置新的纹理。它将被保留 |
| setTextureAtlas(textureAtlas: `cc.TextureAtlas`) → `any` | 设置用于绘制四边形的纹理图集 |
| visit(parent?: `any`) → `any` | — |

## `cc.ParticleExplosion`

爆炸粒子系统

> 继承自 `cc.ParticleSystem` · 定义于 `src/cocos2d/particle/CCParticleExamples.js`

**构造函数**：new cc.ParticleExplosion()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor() → `any` | cc.ParticleExplosion 的构造函数。 |
| initWithTotalParticles(numberOfParticles: `number`) → `boolean` | 使用粒子数初始化爆炸粒子系统 |

## `cc.ParticleFire`

火粒子系统

> 继承自 `cc.ParticleSystem` · 定义于 `src/cocos2d/particle/CCParticleExamples.js`

**构造函数**：new cc.ParticleFire()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor() → `any` | cc.ParticleFire 的构造函数。 |
| initWithTotalParticles(numberOfParticles: `number`) → `boolean` | 使用粒子数初始化火粒子系统 |

## `cc.ParticleFireworks`

烟花粒子系统

> 继承自 `cc.ParticleSystem` · 定义于 `src/cocos2d/particle/CCParticleExamples.js`

**构造函数**：new cc.ParticleFireworks()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor() → `any` | cc.ParticleFireworks 的构造函数。 |
| initWithTotalParticles(numberOfParticles: `number`) → `boolean` | 使用粒子数初始化烟花粒子系统 |

## `cc.ParticleFlower`

花粒子系统

> 继承自 `cc.ParticleSystem` · 定义于 `src/cocos2d/particle/CCParticleExamples.js`

**构造函数**：new cc.ParticleFlower()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor() → `any` | cc.ParticleFlower 的构造函数。 |
| initWithTotalParticles(numberOfParticles: `number`) → `boolean` | 使用粒子数初始化花粒子系统 |

## `cc.ParticleGalaxy`

星系粒子系统

> 继承自 `cc.ParticleSystem` · 定义于 `src/cocos2d/particle/CCParticleExamples.js`

**构造函数**：new cc.ParticleGalaxy()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor() → `any` | cc.ParticleGalaxy 的构造函数。 |
| initWithTotalParticles(numberOfParticles: `number`) → `boolean` | 使用粒子数初始化星系粒子系统 |

## `cc.ParticleMeteor`

流星粒子系统

> 继承自 `cc.ParticleSystem` · 定义于 `src/cocos2d/particle/CCParticleExamples.js`

**构造函数**：new cc.ParticleMeteor()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor() → `any` | cc.ParticleMeteor 的构造函数。 |
| initWithTotalParticles(numberOfParticles: `number`) → `boolean` | 用粒子数初始化流星粒子系统 |

## `cc.ParticleRain`

雨粒子系统

> 继承自 `cc.ParticleSystem` · 定义于 `src/cocos2d/particle/CCParticleExamples.js`

**构造函数**：new cc.ParticleRain()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor() → `any` | cc.ParticleRain 的构造函数。 |
| initWithTotalParticles(numberOfParticles: `number`) → `boolean` | 使用粒子数初始化雨粒子系统 |

## `cc.ParticleSmoke`

烟雾粒子系统

> 继承自 `cc.ParticleSystem` · 定义于 `src/cocos2d/particle/CCParticleExamples.js`

**构造函数**：new cc.ParticleSmoke()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor() → `any` | cc.ParticleSmoke 的构造函数。 |
| initWithTotalParticles(numberOfParticles: `number`) → `boolean` | 使用粒子数初始化烟雾粒子系统 |

## `cc.ParticleSnow`

雪粒子系统

> 继承自 `cc.ParticleSystem` · 定义于 `src/cocos2d/particle/CCParticleExamples.js`

**构造函数**：new cc.ParticleSnow()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor() → `any` | cc.ParticleSnow 的构造函数。 |
| initWithTotalParticles(numberOfParticles: `number`) → `boolean` | 使用粒子数初始化雪粒子系统 |

## `cc.ParticleSpiral`

螺旋粒子系统

> 继承自 `cc.ParticleSystem` · 定义于 `src/cocos2d/particle/CCParticleExamples.js`

**构造函数**：new cc.ParticleSpiral()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor() → `any` | cc.ParticleSpiral 的构造函数。 |
| initWithTotalParticles(numberOfParticles: `number`) → `boolean` | 用粒子数初始化螺旋粒子系统 |

## `cc.ParticleSun`

太阳粒子系统

> 继承自 `cc.ParticleSystem` · 定义于 `src/cocos2d/particle/CCParticleExamples.js`

**构造函数**：new cc.ParticleSun()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor() → `any` | cc.ParticleSun 的构造函数。 |
| initWithTotalParticles(numberOfParticles: `number`) → `boolean` | 使用粒子数初始化太阳粒子系统 |

## `cc.ParticleSystem`

> 继承自 `cc.Node` · 定义于 `src/cocos2d/particle/CCParticleSystem.js`

**构造函数**：new cc.ParticleSystem()

**属性**

| 签名 | 说明 |
| --- | --- |
| active: `boolean` | 指示粒子系统是否被激活。 |
| angle: `number` | 每个粒子设置器的角度。 |
| angleVar: `number` | 每个粒子设置器的角度变化。 |
| atlasIndex: `number` | 批处理节点数组中系统的索引。 |
| autoRemoveOnFinish: `boolean` | 指示当节点没有剩余粒子时是否自动删除。 |
| batchNode: `cc.SpriteBatchNode` | 对精灵批处理节点的弱引用。 |
| drawMode: `number` | — |
| duration: `number` | 发射器将运行多少秒。 -1 表示“永远” |
| emissionRate: `number` | 颗粒物的排放率。 |
| emitterMode: `number` | 发射器模式： CCParticleSystem.MODE_GRAVITY：使用重力、速度、径向和切向加速度； CCParticleSystem.MODE_RADIUS：使用半径移动+旋转。 |
| endColor: `cc.Color` | 每个粒子的结束颜色。 |
| endColorVar: `cc.Color` | 最终颜色的变化。 |
| endRadius: `number` | 粒子的结束半径。仅在“半径”模式下可用。 |
| endRadiusVar: `number` | 结束半径的变化。 |
| endSize: `number` | 每个粒子的最终大小（以像素为单位）。 |
| endSizeVar: `number` | 末端尺寸的变化（以像素为单位）。 |
| endSpin: `number` | 每个粒子的结束角。 |
| endSpinVar: `number` | 端角的变化。 |
| gravity: `cc.Point` | 发射器的重力。 |
| life: `number` | 每个粒子设置器的寿命。 |
| lifeVar: `number` | 生活的变化。 |
| opacityModifyRGB: `boolean` | 指示 alpha 值是否修改颜色。 |
| particleCount: `number` | 当前正在模拟的粒子数量。 |
| positionType: `number` | 粒子运动类型：cc.ParticleSystem.TYPE_FREE \| cc.ParticleSystem.TYPE_GROUPED。 |
| posVar: `cc.Point` | 源位置的变化。 |
| radialAccel: `number` | — |
| radialAccelVar: `number` | — |
| rotatePerS: `number` | 粒子每秒绕源 pos 旋转的度数。仅在“半径”模式下可用。 |
| rotatePerSVar: `number` | 粒子每秒绕源 pos 旋转的度数变化。 |
| rotationIsDir: `boolean` | 指示每个粒子的旋转是否等于其方向。仅在“重力”模式下可用。 |
| shapeType: `number` | 粒子系统的形状类型：cc.ParticleSystem.BALL_SHAPE \| cc.ParticleSystem.STAR_SHAPE。 |
| sourcePos: `cc.Point` | 发射器的源位置。 |
| speed: `cc.Point` | 发射器的速度。 |
| speedVar: `cc.Point` | 速度的变化。 |
| startColor: `cc.Color` | 每个粒子的起始颜色。 |
| startColorVar: `cc.Color` | 起始颜色的变化。 |
| startRadius: `number` | 粒子的起始半径。仅在“半径”模式下可用。 |
| startRadiusVar: `number` | 起始半径的变化。 |
| startSize: `number` | 每个粒子的起始大小（以像素为单位）。 |
| startSizeVar: `number` | 起始大小的变化（以像素为单位）。 |
| startSpin: `number` | 每个粒子的起始角度。 |
| startSpinVar: `number` | 起始角度的变化。 |
| tangentialAccel: `number` | 每个粒子的切向加速度。仅在“重力”模式下可用。 |
| tangentialAccelVar: `number` | 切向加速度的变化。 |
| texture: `cc.Texture2D \| HTMLImageElement \| HTMLCanvasElement` | 粒子系统的纹理。 |
| totalParticles: `number` | 系统的最大粒子数。 |

**方法**

| 签名 | 说明 |
| --- | --- |
| addParticle() → `boolean` | 将粒子添加到发射器 |
| clone() → `cc.ParticleSystem` | 使用深复制来复制对象。 |
| ctor(plistFile?: `any`) → `any` | \*\*\*\*\*\*\*\*变量\*\*\*\*\*\*\*\*\*\*\*\*\* |
| destroyParticleSystem() → `any` | 取消安排“更新”方法。 |
| getAngle() → `number` | 每个粒子的返回角 |
| getAngleVar() → `number` | 每个粒子的返回角方差 |
| getAtlasIndex() → `number` | 返回系统在批处理节点数组中的索引 |
| getBatchNode() → `cc.ParticleBatchNode` | 返回对渲染 cc.Sprite 的 cc.SpriteBatchNode 的弱引用 |
| getBlendFunc() → `cc.BlendFunc` | 获取粒子系统的BlendFunc |
| getBoundingBoxToWorld() → `cc.Rect` | 返回世界空间中粒子系统的边界框 |
| getDrawMode() → `number` | 返回粒子系统的DrawMode（仅限画布模式） |
| getDuration() → `number` | 发射器将运行多少秒。 -1 表示“永远” |
| getEmissionRate() → `number` | 获取粒子的发射率 |
| getEmitterMode() → `number` | 返回发射器模式类型 |
| getEndColor() → `cc.Color` | 获取每个粒子的最终颜色和最终颜色变化 |
| getEndColorVar() → `cc.Color` | 获取每个粒子的最终颜色方差 |
| getEndRadius() → `number` | 返回粒子的结束半径。仅在“半径”模式下可用。 |
| getEndRadiusVar() → `number` | 返回粒子的结束半径方差。仅在“半径”模式下可用。 |
| getEndSize() → `number` | 获取每个粒子的最终大小（以像素为单位） |
| getEndSizeVar() → `number` | 获取每个粒子的最终尺寸方差（以像素为单位） |
| getEndSpin() → `number` | 获取每个粒子的结束角度 |
| getEndSpinVar() → `number` | 获取每个粒子的结束角度方差 |
| getGravity() → `cc.Point` | 发射器返回重力 |
| getLife() → `number` | 返回每个粒子的寿命 |
| getLifeVar() → `number` | 返回每个粒子的寿命方差 |
| getParticleCount() → `number` | 当前正在模拟的粒子数量 |
| getPositionType() → `number` | 获取粒子运动类型：自由或分组 |
| getPosVar() → `cc.Point \| any` | 返回发射器的位置方差 |
| getRadialAccel() → `number` | 返回每个粒子的径向加速度。仅在“重力”模式下可用。 |
| getRadialAccelVar() → `number` | 返回每个粒子的径向加速度方差。仅在“重力”模式下可用。 |
| getRotatePerSecond() → `number` | 获取粒子每秒围绕源 pos 旋转的度数。仅在“半径”模式下可用。 |
| getRotatePerSecondVar() → `number` | 返回rotatePerSecond 的度数方差。仅在“半径”模式下可用。 |
| getRotationIsDir() → `boolean` | 获取每个粒子向其方向的旋转仅在“重力”模式下可用。 |
| getShapeType() → `number` | 返回粒子系统的 ShapeType（仅限画布模式） |
| getSourcePosition() → `cc.Point \| any` | 返回发射器的源位置 |
| getSpeed() → `number` | 每个粒子的返回速度 |
| getSpeedVar() → `number` | 每个粒子的返回速度方差。仅在“重力”模式下可用。 |
| getStartColor() → `cc.Color` | 设置每个粒子的起始颜色 |
| getStartColorVar() → `cc.Color` | 获取每个粒子的起始颜色方差 |
| getStartRadius() → `number` | 返回粒子的起始半径。仅在“半径”模式下可用。 |
| getStartRadiusVar() → `number` | 返回粒子的起始半径方差。仅在“半径”模式下可用。 |
| getStartSize() → `number` | 获取每个粒子的起始大小（以像素为单位） |
| getStartSizeVar() → `number` | 获取每个粒子的像素大小方差 |
| getStartSpin() → `number` | 获取每个粒子的初始角度 |
| getStartSpinVar() → `number` | 获取每个粒子的初始角度方差 |
| getTangentialAccel() → `number` | 返回每个粒子的切向加速度。仅在“重力”模式下可用。 |
| getTangentialAccelVar() → `number` | 返回每个粒子的切向加速度方差。仅在“重力”模式下可用。 |
| getTexture() → `cc.Texture2D` | 获取粒子系统的纹理 |
| getTotalParticles() → `number` | 获取系统的最大粒子数 |
| ignoreColor(ignore: `boolean`) → `any` | 这是一个针对性能的 hack 功能，仅在 Canvas 模式下可用。 |
| init() → `any` | 初始化一个 cc.ParticleSystem |
| initParticle(particle: `cc.Particle`) → `any` | 初始化一个粒子 |
| initTexCoordsWithRect(pointRect: `cc.Rect`) → `any` | 使用矩形测量点初始化纹理 |
| initWithDictionary(dictionary: `object`, dirname: `string`) → `boolean` | 从 NSDictionary 和加载 png 的路径初始化粒子系统 |
| initWithFile(plistFile: `string`) → `boolean` | — |
| initWithTotalParticles(numberOfParticles: `number`) → `boolean` | 用固定数量的粒子初始化系统 |
| isActive() → `boolean` | 返回粒子系统处于活动状态 |
| isAutoRemoveOnFinish() → `boolean` | 返回当节点没有剩余粒子时是否自动删除。 |
| isBlendAdditive() → `boolean` | 颗粒是否使用混合添加剂。 |
| isFull() → `boolean` | 系统是否已满 |
| isOpacityModifyRGB() → `boolean` | alpha 值是否会修改颜色获取器 |
| listenBackToForeground(obj: `cc.Class`) → `any` | Android 上监听进入前台的事件（native 的空函数） |
| postStep() → `any` | 应该被子类覆盖 |
| resetSystem() → `any` | 杀死所有生命粒子。 |
| setAngle(angle: `number`) → `any` | 每个粒子设置器的角度 |
| setAngleVar(angleVar: `any`) → `any` | 每个粒子设置器的角度变化 |
| setAtlasIndex(atlasIndex: `number`) → `any` | 设置系统在批处理节点数组中的索引 |
| setAutoRemoveOnFinish(isAutoRemoveOnFinish: `boolean`) → `any` | 设置当节点没有剩余粒子时是否自动删除。 |
| setBatchNode(batchNode: `cc.ParticleBatchNode`) → `any` | 设置对渲染 cc.Sprite 的 cc.SpriteBatchNode 的弱引用 |
| setBlendAdditive(isBlendAdditive: `boolean`) → `any` | 颗粒是否使用混合添加剂。 |
| setBlendFunc(src: `number`, dst: `number`) → `any` | 设置粒子系统的BlendFunc |
| setDisplayFrame(spriteFrame: `cc.SpriteFrame`) → `any` | 将新的 CCSpriteFrame 设置为粒子。 |
| setDrawMode(drawMode: `number`) → `any` | 粒子系统设置器的 DrawMode（仅限画布模式） |
| setDuration(duration: `number`) → `any` | 设置发射器的运行秒数 |
| setEmissionRate(emissionRate: `number`) → `any` | 设置粒子的发射率 |
| setEmitterMode(emitterMode: `number`) → `any` | 在不同类型的发射器模式之间切换： |
| setEndColor(endColor: `cc.Color`) → `any` | 设置每个粒子的结束颜色和结束颜色变化 |
| setEndColorVar(endColorVar: `cc.Color`) → `any` | 设置每个粒子的最终颜色方差 |
| setEndRadius(endRadius: `number`) → `any` | 粒子设置器的结束半径。仅在“半径”模式下可用。 |
| setEndRadiusVar(endRadiusVar: `any`) → `any` | 粒子设置器的最终半径变化。仅在“半径”模式下可用。 |
| setEndSize(endSize: `any`) → `any` | 设置每个粒子的最终大小（以像素为单位） |
| setEndSizeVar(endSizeVar: `number`) → `any` | 设置每个粒子的最终大小差异（以像素为单位） |
| setEndSpin(endSpin: `number`) → `any` | 设置每个粒子的结束角度 |
| setEndSpinVar(endSpinVar: `number`) → `any` | 设置每个粒子的结束角度方差 |
| setGravity(gravity: `cc.Point`) → `any` | 发射器设置器重力 |
| setLife(life: `number`) → `any` | 每个粒子设置器的寿命 |
| setLifeVar(lifeVar: `number`) → `any` | 每个粒子设置器的寿命差异 |
| setOpacityModifyRGB(newValue?: `any`) → `any` | alpha 值是否会修改颜色设置器 |
| setParticleCount(particleCount: `number`) → `any` | 颗粒沉降器数量 |
| setPositionType(positionType: `number`) → `any` | 设置粒子运动类型：自由或分组 |
| setPosVar(posVar: `cc.Point`) → `any` | 发射器设置器的位置变化 |
| setRadialAccel(radialAccel: `number`) → `any` | 每个粒子设置器的径向加速度。仅在“重力”模式下可用。 |
| setRadialAccelVar(radialAccelVar: `number`) → `any` | 每个粒子设置器的径向加速度方差。仅在“重力”模式下可用。 |
| setRotatePerSecond(degrees: `number`) → `any` | 设置粒子每秒绕源 pos 旋转的度数。仅在“半径”模式下可用。 |
| setRotatePerSecondVar(degrees: `any`) → `any` | rotatePerSecond setter 的度数变化。仅在“半径”模式下可用。 |
| setRotation(newRotation?: `any`) → `any` | — |
| setRotationIsDir(t: `boolean`) → `any` | 将每个粒子的旋转设置为其方向仅在“重力”模式下可用。 |
| setScale(scale?: `any`, scaleY?: `any`) → `any` | — |
| setScaleX(newScaleX?: `any`) → `any` | — |
| setScaleY(newScaleY?: `any`) → `any` | — |
| setShapeType(shapeType: `number`) → `any` | 粒子系统设置器的形状类型（仅限画布模式） |
| setSourcePosition(sourcePosition: `any`) → `any` | 发射器设置器的源位置 |
| setSpeed(speed: `number`) → `any` | 每个粒子设定器的速度 |
| setSpeedVar(speedVar: `number`) → `any` | 每个粒子设置器的速度差异。仅在“重力”模式下可用。 |
| setStartColor(startColor: `cc.Color`) → `any` | 获取每个粒子的起始颜色 |
| setStartColorVar(startColorVar: `cc.Color`) → `any` | 设置每个粒子的起始颜色方差 |
| setStartRadius(startRadius: `number`) → `any` | 粒子设置器的起始半径。仅在“半径”模式下可用。 |
| setStartRadiusVar(startRadiusVar: `number`) → `any` | 粒子设置器的起始半径变化。仅在“半径”模式下可用。 |
| setStartSize(startSize: `number`) → `any` | 设置每个粒子的起始大小（以像素为单位） |
| setStartSizeVar(startSizeVar: `number`) → `any` | 设置每个粒子的像素大小方差 |
| setStartSpin(startSpin: `number`) → `any` | 设置每个粒子的初始角度 |
| setStartSpinVar(startSpinVar: `number`) → `any` | 设置每个粒子的初始角度方差 |
| setTangentialAccel(tangentialAccel: `number`) → `any` | 每个粒子设置器的切向加速度。仅在“重力”模式下可用。 |
| setTangentialAccelVar(tangentialAccelVar: `number`) → `any` | 每个粒子设置器的切向加速度方差。仅在“重力”模式下可用。 |
| setTexture(texture: `cc.Texture2D`) → `any` | 设置粒子系统的纹理 |
| setTextureWithRect(texture: `cc.Texture2D`, rect: `cc.Rect`) → `any` | 用矩形设置新纹理。矩形以点为单位。 |
| setTotalParticles(tp: `number`) → `any` | 设置系统最大粒子数 |
| stopSystem() → `any` | 停止发射粒子。运行的粒子将继续运行直至死亡 |
| update(dt: `number`) → `any` | 更新发射器的状态 |
| updateQuadWithParticle(particle: `cc.Particle`, newPosition: `cc.Point`) → `any` | 应该被子类覆盖 |
| updateWithNoTime() → `any` | 更新发射器的状态（dt = 0） |

## `cc.ParticleSystem.ModeA`

模式A：重力、方向、径向加速度、切向加速度

> 定义于 `src/cocos2d/particle/CCParticleSystem.js`

**构造函数**：new cc.ParticleSystem.ModeA(gravity?: `cc.Point`, speed?: `number`, speedVar?: `number`, tangentialAccel?: `number`, tangentialAccelVar?: `number`, radialAccel?: `number`, radialAccelVar?: `number`, rotationIsDir?: `boolean`)

**属性**

| 签名 | 说明 |
| --- | --- |
| gravity: `any` | 重力值。仅在“重力”模式下可用。 |
| radialAccel: `any` | 每个粒子的径向加速度。仅在“重力”模式下可用。 |
| radialAccelVar: `any` | 每个粒子的径向加速度方差。仅在“重力”模式下可用。 |
| rotationIsDir: `any` | 将每个粒子的旋转设置为其方向仅在“重力”模式下可用。 |
| speed: `any` | 每个粒子的速度。仅在“重力”模式下可用。 |
| speedVar: `any` | 每个粒子的速度方差。仅在“重力”模式下可用。 |
| tangentialAccel: `any` | 每个粒子的切向加速度。仅在“重力”模式下可用。 |
| tangentialAccelVar: `any` | 每个粒子的切向加速度方差。仅在“重力”模式下可用。 |

## `cc.ParticleSystem.ModeB`

模式B：半径模式

> 定义于 `src/cocos2d/particle/CCParticleSystem.js`

**构造函数**：new cc.ParticleSystem.ModeB(startRadius?: `number`, startRadiusVar?: `number`, endRadius?: `number`, endRadiusVar?: `number`, rotatePerSecond?: `number`, rotatePerSecondVar?: `number`)

**属性**

| 签名 | 说明 |
| --- | --- |
| endRadius: `any` | 粒子的结束半径。仅在“半径”模式下可用。 |
| endRadiusVar: `any` | 粒子的结束半径方差。仅在“半径”模式下可用。 |
| rotatePerSecond: `any` | 粒子每秒绕源 pos 旋转的度数。仅在“半径”模式下可用。 |
| rotatePerSecondVar: `any` | rotatePerSecond 的度数变化。仅在“半径”模式下可用。 |
| startRadius: `any` | 粒子的起始半径。仅在“半径”模式下可用。 |
| startRadiusVar: `any` | 粒子的起始半径方差。仅在“半径”模式下可用。 |

## `cc.PNGReader`

png 文件阅读器

> 定义于 `src/cocos2d/particle/CCPNGReader.js`

**构造函数**：new cc.PNGReader()

**方法**

| 签名 | 说明 |
| --- | --- |
| copyToImageData(imageData: `any`, pixels: `any`) → `any` | — |
| ctor(data: `any`) → `any` | — |
| decodePalette() → `any` | — |
| decodePixels(data: `any`) → `any` | — |
| read(bytes: `any`) → `any` | — |
| readUInt16() → `any` | — |
| readUInt32() → `any` | — |
| render(canvas: `any`) → `any` | — |

## `cc.tiffReader`

cc.tiffReader 是一个单例对象，它是一个 tiff 文件阅读器，它可以解析字节数组以绘制到画布中

> 定义于 `src/cocos2d/particle/CCTIFFReader.js`

**方法**

| 签名 | 说明 |
| --- | --- |
| checkLittleEndian() → `any` | — |
| clampColorSample(colorSample: `any`, bitsPerSample: `any`) → `any` | — |
| getBits(numBits: `any`, byteOffset: `any`, bitOffset: `any`) → `any` | — |
| getBytes(numBytes: `any`, offset: `any`) → `any` | — |
| getFieldTagName(fieldTag: `any`) → `any` | — |
| getFieldTypeLength(fieldTypeName: `any`) → `any` | — |
| getFieldTypeName(fieldType: `any`) → `any` | — |
| getFieldValues(fieldTagName: `any`, fieldTypeName: `any`, typeCount: `any`, valueOffset: `any`) → `any` | — |
| getUint16(offset: `any`) → `any` | — |
| getUint32(offset: `any`) → `any` | — |
| getUint8(offset: `any`) → `any` | — |
| hasTowel() → `any` | — |
| parseFileDirectory(byteOffset: `any`) → `any` | — |
| parseTIFF(tiffData: `any[]`, canvas: `HTMLCanvasElement`) → `*` | — |

## 全局函数

| 签名 | 说明 |
| --- | --- |
| cc.ParticleBatchNode.CanvasRenderCmd() → `any` | cc.ParticleBatchNode的Canvas渲染对象 |
| cc.ParticleBatchNode.create(fileImage: `string \| cc.Texture2D`, capacity: `number`) → `cc.ParticleBatchNode` | 使用磁盘上的文件名（有关支持的格式列表，请参阅 cc.Texture2D 类）、粒子容量来初始化粒子系统 **已弃用**：从 v3.0 开始，请使用 new cc.ParticleBatchNode(filename,capacity) 代替。 |
| cc.ParticleBatchNode.WebGLRenderCmd() → `any` | cc.ParticleBatchNode的WebGL渲染对象 |
| cc.ParticleExplosion.create() → `cc.ParticleExplosion` | 创建爆炸粒子系统 **已弃用**：从 v3.0 开始，请使用 new cc.ParticleExplosion() 代替。 |
| cc.ParticleFire.create() → `cc.ParticleFire` | 创建火焰粒子系统 **已弃用**：从 v3.0 开始请使用 new cc.ParticleFire() 代替 |
| cc.ParticleFireworks.create() → `cc.ParticleFireworks` | 创建烟花粒子系统 **已弃用**：从 v3.0 开始，请使用 new cc.ParticleFireworks() 代替。 |
| cc.ParticleFlower.create() → `cc.ParticleFlower` | 创建花朵粒子系统 **已弃用**：从 v3.0 开始，请使用 new cc.ParticleFlower() 代替。 |
| cc.ParticleGalaxy.create() → `cc.ParticleGalaxy` | 创建星系粒子系统 **已弃用**：从 v3.0 开始，请使用 new cc.OarticleGalaxy() 代替。 |
| cc.ParticleMeteor.create() → `cc.ParticleMeteor` | 创建流星粒子系统 **已弃用**：从 v3.0 开始，请使用 new cc.ParticleMeteor() 代替。 |
| cc.ParticleRain.create() → `cc.ParticleRain` | 创建雨粒子系统 **已弃用**：从 v3.0 开始，请使用 cc.ParticleRain() 代替。 |
| cc.ParticleSmoke.create() → `cc.ParticleSmoke` | 创建烟雾粒子系统 **已弃用**：从 v3.0 开始，请使用 new cc.ParticleSmoke() 代替。 |
| cc.ParticleSnow.create() → `cc.ParticleSnow` | 创建雪粒子系统 **已弃用**：从 v3.0 开始，请使用 new cc.ParticleSnow() 代替。 |
| cc.ParticleSpiral.create() → `cc.ParticleSpiral` | 创建螺旋粒子系统 **已弃用**：从 v3.0 开始，请使用 new cc.ParticleSpiral() 代替。 |
| cc.ParticleSun.create() → `cc.ParticleSun` | 创建太阳粒子系统 **已弃用**：从 v3.0 开始，请使用 new cc.ParticleSun() 代替。 |
| cc.ParticleSystem.CanvasRenderCmd() → `any` | — |
| cc.ParticleSystem.create(plistFile: `string \| number`) → `cc.ParticleSystem` | 返回 dict 中通过 key 找到的字符串。 **已弃用**：从 v3.0 开始，请使用 new cc.ParticleSysytem(plistFile) 代替。 |
| cc.ParticleSystem.createWithTotalParticles(plistFile: `string \| number`) → `cc.ParticleSystem` | 返回 dict 中通过 key 找到的字符串。 **已弃用**：从 v3.0 开始，请使用 new cc.ParticleSysytem(plistFile) 代替。 |
| cc.ParticleSystem.WebGLRenderCmd() → `any` | ParticleSystem 的 WebGL 渲染命令 |

## 常量与变量

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| `cc.PARTICLE_DEFAULT_CAPACITY` | `number` | 粒子默认容量 |
| `cc.Particle.TemporaryPoints` | `any[]` | 用于优化粒子更新的 Point 实例数组 |
| `cc.ParticleSystem.BALL_SHAPE` | `number` | 粒子形状模式的球形 |
| `cc.ParticleSystem.DURATION_INFINITY` | `number` | 粒子发射器永远存在 |
| `cc.ParticleSystem.MODE_GRAVITY` | `number` | 重力模式（A模式） |
| `cc.ParticleSystem.MODE_RADIUS` | `number` | 半径模式（B模式） |
| `cc.ParticleSystem.SHAPE_MODE` | `number` | 粒子绘制形状模式 |
| `cc.ParticleSystem.STAR_SHAPE` | `number` | 粒子形状模式的星形 |
| `cc.ParticleSystem.START_RADIUS_EQUAL_TO_END_RADIUS` | `number` | 粒子的起始半径等于终止半径 |
| `cc.ParticleSystem.START_SIZE_EQUAL_TO_END_SIZE` | `number` | 粒子的起始尺寸等于结束尺寸 |
| `cc.ParticleSystem.TEXTURE_MODE` | `number` | 粒子绘制的纹理模式 |
| `cc.ParticleSystem.TYPE_FREE` | `number` | 生命粒子附着在世界上，并且不受发射器重新定位的影响。 |
| `cc.ParticleSystem.TYPE_GROUPED` | `number` | 生命粒子附着在发射器上并随之平移。 |
| `cc.ParticleSystem.TYPE_RELATIVE` | `number` | 生命粒子附着在世界上，但会跟随发射器重新定位。 |
