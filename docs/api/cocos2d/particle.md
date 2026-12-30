# Particle

Source: `src/cocos2d/particle/` · classes 20 · functions 18 · constants / vars 14

## Class Index

| Class | Extends | Description |
| --- | --- | --- |
| [cc.Particle](#ccparticle) | `—` | Structure that contains the values of each particle |
| [cc.Particle.ModeA](#ccparticlemodea) | `—` | Mode A: gravity, direction, radial accel, tangential accel |
| [cc.Particle.ModeB](#ccparticlemodeb) | `—` | Mode B: radius mode |
| [cc.ParticleBatchNode](#ccparticlebatchnode) | `cc.ParticleSystem` | — |
| [cc.ParticleExplosion](#ccparticleexplosion) | `cc.ParticleSystem` | An explosion particle system |
| [cc.ParticleFire](#ccparticlefire) | `cc.ParticleSystem` | A fire particle system |
| [cc.ParticleFireworks](#ccparticlefireworks) | `cc.ParticleSystem` | A fireworks particle system |
| [cc.ParticleFlower](#ccparticleflower) | `cc.ParticleSystem` | A flower particle system |
| [cc.ParticleGalaxy](#ccparticlegalaxy) | `cc.ParticleSystem` | A galaxy particle system |
| [cc.ParticleMeteor](#ccparticlemeteor) | `cc.ParticleSystem` | A meteor particle system |
| [cc.ParticleRain](#ccparticlerain) | `cc.ParticleSystem` | A rain particle system |
| [cc.ParticleSmoke](#ccparticlesmoke) | `cc.ParticleSystem` | A smoke particle system |
| [cc.ParticleSnow](#ccparticlesnow) | `cc.ParticleSystem` | A snow particle system |
| [cc.ParticleSpiral](#ccparticlespiral) | `cc.ParticleSystem` | A spiral particle system |
| [cc.ParticleSun](#ccparticlesun) | `cc.ParticleSystem` | A sun particle system |
| [cc.ParticleSystem](#ccparticlesystem) | `cc.Node` | — |
| [cc.ParticleSystem.ModeA](#ccparticlesystemmodea) | `—` | Mode A: gravity, direction, radial accel, tangential accel |
| [cc.ParticleSystem.ModeB](#ccparticlesystemmodeb) | `—` | Mode B: radius mode |
| [cc.PNGReader](#ccpngreader) | `—` | A png file reader |
| [cc.tiffReader](#cctiffreader) | `—` | cc.tiffReader is a singleton object, it's a tiff file reader, it can parse byte array to draw into a canvas |

## `cc.Particle`

Structure that contains the values of each particle

> Defined in `src/cocos2d/particle/CCParticleSystem.js`

**Constructor**:new cc.Particle(pos?: `cc.Point`, startPos?: `cc.Point`, color?: `cc.Color`, deltaColor?: `cc.Color`, size?: `cc.Size`, deltaSize?: `cc.Size`, rotation?: `number`, deltaRotation?: `number`, timeToLive?: `number`, atlasIndex?: `number`, modeA?: `cc.Particle.ModeA`, modeB?: `cc.Particle.ModeA`)

**Properties**

| Signature | Description |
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

Mode A: gravity, direction, radial accel, tangential accel

> Defined in `src/cocos2d/particle/CCParticleSystem.js`

**Constructor**:new cc.Particle.ModeA(dir: `cc.Point`, radialAccel: `number`, tangentialAccel: `number`)

**Properties**

| Signature | Description |
| --- | --- |
| dir: `any` | — |
| radialAccel: `any` | — |
| tangentialAccel: `any` | — |

## `cc.Particle.ModeB`

Mode B: radius mode

> Defined in `src/cocos2d/particle/CCParticleSystem.js`

**Constructor**:new cc.Particle.ModeB(angle: `number`, degreesPerSecond: `number`, radius: `number`, deltaRadius: `number`)

**Properties**

| Signature | Description |
| --- | --- |
| angle: `any` | — |
| degreesPerSecond: `any` | — |
| deltaRadius: `any` | — |
| radius: `any` | — |

## `cc.ParticleBatchNode`

> Inherits from `cc.ParticleSystem` · Defined in `src/cocos2d/particle/CCParticleBatchNode.js`

**Constructor**:new cc.ParticleBatchNode(fileImage: `string \| cc.Texture2D`, capacity: `number`)

**Properties**

| Signature | Description |
| --- | --- |
| texture: `cc.Texture2D \| HTMLImageElement \| HTMLCanvasElement` | The used texture |
| textureAtlas: `cc.TextureAtlas` | The texture atlas used for drawing the quads |

**Methods**

| Signature | Description |
| --- | --- |
| addChild(child?: `any`, zOrder?: `any`, tag?: `any`) → `any` | Add a child into the cc.ParticleBatchNode |
| ctor(fileImage?: `any`, capacity?: `any`) → `any` | initializes the particle system with the name of a file on disk (for a list of supported formats look at the cc.Texture2D class), a capacity of particles |
| disableParticle(particleIndex: `number`) → `any` | disables a particle by inserting a 0'd quad into the texture atlas |
| getBlendFunc() → `cc.BlendFunc` | returns the blending function used for the texture |
| getTexture() → `cc.Texture2D` | returns the used texture |
| getTextureAtlas() → `cc.TextureAtlas` | return the texture atlas used for drawing the quads |
| init(fileImage?: `any`, capacity?: `any`) → `any` | initializes the particle system with the name of a file on disk (for a list of supported formats look at the cc.Texture2D class), a capacity of particles |
| initWithFile(fileImage?: `any`, capacity?: `any`) → `any` | initializes the particle system with the name of a file on disk (for a list of supported formats look at the cc.Texture2D class), a capacity of particles |
| initWithTexture(texture: `cc.Texture2D \| HTMLImageElement \| HTMLCanvasElement`, capacity: `number`) → `boolean` | initializes the particle system with cc.Texture2D, a capacity of particles |
| insertChild(pSystem: `cc.ParticleSystem`, index: `number`) → `any` | Inserts a child into the cc.ParticleBatchNode |
| removeAllChildren(doCleanup?: `boolean`) → `any` | — |
| removeChild(child?: `any`, cleanup?: `any`) → `any` | — |
| removeChildAtIndex(index: `number`, doCleanup: `boolean`) → `any` | — |
| reorderChild(child?: `any`, zOrder?: `any`) → `any` | Reorder will be done in this function, no "lazy" reorder to particles |
| setBlendFunc(src?: `any`, dst?: `any`) → `any` | set the blending function used for the texture |
| setTexture(texture: `cc.Texture2D`) → `any` | sets a new texture. it will be retained |
| setTextureAtlas(textureAtlas: `cc.TextureAtlas`) → `any` | set the texture atlas used for drawing the quads |
| visit(parent?: `any`) → `any` | — |

## `cc.ParticleExplosion`

An explosion particle system

> Inherits from `cc.ParticleSystem` · Defined in `src/cocos2d/particle/CCParticleExamples.js`

**Constructor**:new cc.ParticleExplosion()

**Methods**

| Signature | Description |
| --- | --- |
| ctor() → `any` | The cc.ParticleExplosion's constructor. |
| initWithTotalParticles(numberOfParticles: `number`) → `boolean` | initialize an explosion particle system with number Of Particles |

## `cc.ParticleFire`

A fire particle system

> Inherits from `cc.ParticleSystem` · Defined in `src/cocos2d/particle/CCParticleExamples.js`

**Constructor**:new cc.ParticleFire()

**Methods**

| Signature | Description |
| --- | --- |
| ctor() → `any` | The cc.ParticleFire's constructor. |
| initWithTotalParticles(numberOfParticles: `number`) → `boolean` | initialize a fire particle system with number Of Particles |

## `cc.ParticleFireworks`

A fireworks particle system

> Inherits from `cc.ParticleSystem` · Defined in `src/cocos2d/particle/CCParticleExamples.js`

**Constructor**:new cc.ParticleFireworks()

**Methods**

| Signature | Description |
| --- | --- |
| ctor() → `any` | The cc.ParticleFireworks's constructor. |
| initWithTotalParticles(numberOfParticles: `number`) → `boolean` | initialize a fireworks particle system with number Of Particles |

## `cc.ParticleFlower`

A flower particle system

> Inherits from `cc.ParticleSystem` · Defined in `src/cocos2d/particle/CCParticleExamples.js`

**Constructor**:new cc.ParticleFlower()

**Methods**

| Signature | Description |
| --- | --- |
| ctor() → `any` | The cc.ParticleFlower's constructor. |
| initWithTotalParticles(numberOfParticles: `number`) → `boolean` | initialize a flower particle system with number Of Particles |

## `cc.ParticleGalaxy`

A galaxy particle system

> Inherits from `cc.ParticleSystem` · Defined in `src/cocos2d/particle/CCParticleExamples.js`

**Constructor**:new cc.ParticleGalaxy()

**Methods**

| Signature | Description |
| --- | --- |
| ctor() → `any` | The cc.ParticleGalaxy's constructor. |
| initWithTotalParticles(numberOfParticles: `number`) → `boolean` | initialize a galaxy particle system with number Of Particles |

## `cc.ParticleMeteor`

A meteor particle system

> Inherits from `cc.ParticleSystem` · Defined in `src/cocos2d/particle/CCParticleExamples.js`

**Constructor**:new cc.ParticleMeteor()

**Methods**

| Signature | Description |
| --- | --- |
| ctor() → `any` | The cc.ParticleMeteor's constructor. |
| initWithTotalParticles(numberOfParticles: `number`) → `boolean` | initialize a meteor particle system with number Of Particles |

## `cc.ParticleRain`

A rain particle system

> Inherits from `cc.ParticleSystem` · Defined in `src/cocos2d/particle/CCParticleExamples.js`

**Constructor**:new cc.ParticleRain()

**Methods**

| Signature | Description |
| --- | --- |
| ctor() → `any` | The cc.ParticleRain's constructor. |
| initWithTotalParticles(numberOfParticles: `number`) → `boolean` | initialize a rain particle system with number Of Particles |

## `cc.ParticleSmoke`

A smoke particle system

> Inherits from `cc.ParticleSystem` · Defined in `src/cocos2d/particle/CCParticleExamples.js`

**Constructor**:new cc.ParticleSmoke()

**Methods**

| Signature | Description |
| --- | --- |
| ctor() → `any` | The cc.ParticleSmoke's constructor. |
| initWithTotalParticles(numberOfParticles: `number`) → `boolean` | initialize a smoke particle system with number Of Particles |

## `cc.ParticleSnow`

A snow particle system

> Inherits from `cc.ParticleSystem` · Defined in `src/cocos2d/particle/CCParticleExamples.js`

**Constructor**:new cc.ParticleSnow()

**Methods**

| Signature | Description |
| --- | --- |
| ctor() → `any` | The cc.ParticleSnow's constructor. |
| initWithTotalParticles(numberOfParticles: `number`) → `boolean` | initialize a snow particle system with number Of Particles |

## `cc.ParticleSpiral`

A spiral particle system

> Inherits from `cc.ParticleSystem` · Defined in `src/cocos2d/particle/CCParticleExamples.js`

**Constructor**:new cc.ParticleSpiral()

**Methods**

| Signature | Description |
| --- | --- |
| ctor() → `any` | The cc.ParticleSpiral's constructor. |
| initWithTotalParticles(numberOfParticles: `number`) → `boolean` | initialize a spiral particle system with number Of Particles |

## `cc.ParticleSun`

A sun particle system

> Inherits from `cc.ParticleSystem` · Defined in `src/cocos2d/particle/CCParticleExamples.js`

**Constructor**:new cc.ParticleSun()

**Methods**

| Signature | Description |
| --- | --- |
| ctor() → `any` | The cc.ParticleSun's constructor. |
| initWithTotalParticles(numberOfParticles: `number`) → `boolean` | initialize a sun particle system with number Of Particles |

## `cc.ParticleSystem`

> Inherits from `cc.Node` · Defined in `src/cocos2d/particle/CCParticleSystem.js`

**Constructor**:new cc.ParticleSystem()

**Properties**

| Signature | Description |
| --- | --- |
| active: `boolean` | Indicate whether the particle system is activated. |
| angle: `number` | Angle of each particle setter. |
| angleVar: `number` | Variation of angle of each particle setter. |
| atlasIndex: `number` | Index of system in batch node array. |
| autoRemoveOnFinish: `boolean` | Indicate whether the node will be auto-removed when it has no particles left. |
| batchNode: `cc.SpriteBatchNode` | Weak reference to the sprite batch node. |
| drawMode: `number` | — |
| duration: `number` | How many seconds the emitter wil run. -1 means 'forever' |
| emissionRate: `number` | Emission rate of the particles. |
| emitterMode: `number` | Emitter modes: CCParticleSystem.MODE_GRAVITY: uses gravity, speed, radial and tangential acceleration; CCParticleSystem.MODE_RADIUS: uses radius movement + rotation. |
| endColor: `cc.Color` | Ending color of each particle. |
| endColorVar: `cc.Color` | Variation of the end color. |
| endRadius: `number` | Ending radius of the particles. Only available in 'Radius' mode. |
| endRadiusVar: `number` | Variation of the ending radius. |
| endSize: `number` | End size in pixels of each particle. |
| endSizeVar: `number` | Variation of end size in pixels. |
| endSpin: `number` | End angle of each particle. |
| endSpinVar: `number` | Variation of end angle. |
| gravity: `cc.Point` | Gravity of the emitter. |
| life: `number` | Life of each particle setter. |
| lifeVar: `number` | Variation of life. |
| opacityModifyRGB: `boolean` | Indicate whether the alpha value modify color. |
| particleCount: `number` | Current quantity of particles that are being simulated. |
| positionType: `number` | Particles movement type: cc.ParticleSystem.TYPE_FREE \| cc.ParticleSystem.TYPE_GROUPED. |
| posVar: `cc.Point` | Variation of source position. |
| radialAccel: `number` | — |
| radialAccelVar: `number` | — |
| rotatePerS: `number` | Number of degress to rotate a particle around the source pos per second. Only available in 'Radius' mode. |
| rotatePerSVar: `number` | Variation of the degress to rotate a particle around the source pos per second. |
| rotationIsDir: `boolean` | Indicate whether the rotation of each particle equals to its direction. Only available in 'Gravity' mode. |
| shapeType: `number` | ShapeType of ParticleSystem : cc.ParticleSystem.BALL_SHAPE \| cc.ParticleSystem.STAR_SHAPE. |
| sourcePos: `cc.Point` | Source position of the emitter. |
| speed: `cc.Point` | Speed of the emitter. |
| speedVar: `cc.Point` | Variation of the speed. |
| startColor: `cc.Color` | Start color of each particle. |
| startColorVar: `cc.Color` | Variation of the start color. |
| startRadius: `number` | Starting radius of the particles. Only available in 'Radius' mode. |
| startRadiusVar: `number` | Variation of the starting radius. |
| startSize: `number` | Start size in pixels of each particle. |
| startSizeVar: `number` | Variation of start size in pixels. |
| startSpin: `number` | Start angle of each particle. |
| startSpinVar: `number` | Variation of start angle. |
| tangentialAccel: `number` | Tangential acceleration of each particle. Only available in 'Gravity' mode. |
| tangentialAccelVar: `number` | Variation of the tangential acceleration. |
| texture: `cc.Texture2D \| HTMLImageElement \| HTMLCanvasElement` | Texture of Particle System. |
| totalParticles: `number` | Maximum particles of the system. |

**Methods**

| Signature | Description |
| --- | --- |
| addParticle() → `boolean` | Add a particle to the emitter |
| clone() → `cc.ParticleSystem` | to copy object with deep copy. |
| ctor(plistFile?: `any`) → `any` | \*\*\*\*\*\*\*\*variables\*\*\*\*\*\*\*\*\*\*\*\*\* |
| destroyParticleSystem() → `any` | Unschedules the "update" method. |
| getAngle() → `number` | Return angle of each particle |
| getAngleVar() → `number` | Return angle variance of each particle |
| getAtlasIndex() → `number` | return index of system in batch node array |
| getBatchNode() → `cc.ParticleBatchNode` | return weak reference to the cc.SpriteBatchNode that renders the cc.Sprite |
| getBlendFunc() → `cc.BlendFunc` | get BlendFunc of Particle System |
| getBoundingBoxToWorld() → `cc.Rect` | return bounding box of particle system in world space |
| getDrawMode() → `number` | Return DrawMode of ParticleSystem (Canvas Mode only) |
| getDuration() → `number` | How many seconds the emitter wil run. -1 means 'forever' |
| getEmissionRate() → `number` | get emission rate of the particles |
| getEmitterMode() → `number` | return kind of emitter modes |
| getEndColor() → `cc.Color` | get end color and end color variation of each particle |
| getEndColorVar() → `cc.Color` | get end color variance of each particle |
| getEndRadius() → `number` | Return ending radius of the particles. Only available in 'Radius' mode. |
| getEndRadiusVar() → `number` | Return ending radius variance of the particles. Only available in 'Radius' mode. |
| getEndSize() → `number` | get end size in pixels of each particle |
| getEndSizeVar() → `number` | get end size variance in pixels of each particle |
| getEndSpin() → `number` | get end angle of each particle |
| getEndSpinVar() → `number` | get end angle variance of each particle |
| getGravity() → `cc.Point` | Return Gravity of emitter |
| getLife() → `number` | Return life of each particle |
| getLifeVar() → `number` | Return life variance of each particle |
| getParticleCount() → `number` | Quantity of particles that are being simulated at the moment |
| getPositionType() → `number` | get particles movement type: Free or Grouped |
| getPosVar() → `cc.Point \| any` | Return Position variance of the emitter |
| getRadialAccel() → `number` | Return radial acceleration of each particle. Only available in 'Gravity' mode. |
| getRadialAccelVar() → `number` | Return radial acceleration variance of each particle. Only available in 'Gravity' mode. |
| getRotatePerSecond() → `number` | get Number of degress to rotate a particle around the source pos per second. Only available in 'Radius' mode. |
| getRotatePerSecondVar() → `number` | Return Variance in degrees for rotatePerSecond. Only available in 'Radius' mode. |
| getRotationIsDir() → `boolean` | get the rotation of each particle to its direction Only available in 'Gravity' mode. |
| getShapeType() → `number` | Return ShapeType of ParticleSystem (Canvas Mode only) |
| getSourcePosition() → `cc.Point \| any` | Return sourcePosition of the emitter |
| getSpeed() → `number` | Return Speed of each particle |
| getSpeedVar() → `number` | return speed variance of each particle. Only available in 'Gravity' mode. |
| getStartColor() → `cc.Color` | set start color of each particle |
| getStartColorVar() → `cc.Color` | get start color variance of each particle |
| getStartRadius() → `number` | Return starting radius of the particles. Only available in 'Radius' mode. |
| getStartRadiusVar() → `number` | Return starting radius variance of the particles. Only available in 'Radius' mode. |
| getStartSize() → `number` | get start size in pixels of each particle |
| getStartSizeVar() → `number` | get size variance in pixels of each particle |
| getStartSpin() → `number` | get initial angle of each particle |
| getStartSpinVar() → `number` | get initial angle variance of each particle |
| getTangentialAccel() → `number` | Return tangential acceleration of each particle. Only available in 'Gravity' mode. |
| getTangentialAccelVar() → `number` | Return tangential acceleration variance of each particle. Only available in 'Gravity' mode. |
| getTexture() → `cc.Texture2D` | get Texture of Particle System |
| getTotalParticles() → `number` | get maximum particles of the system |
| ignoreColor(ignore: `boolean`) → `any` | This is a hack function for performance, it's only available on Canvas mode. |
| init() → `any` | initializes a cc.ParticleSystem |
| initParticle(particle: `cc.Particle`) → `any` | Initializes a particle |
| initTexCoordsWithRect(pointRect: `cc.Rect`) → `any` | initializes the texture with a rectangle measured Points |
| initWithDictionary(dictionary: `object`, dirname: `string`) → `boolean` | initializes a particle system from a NSDictionary and the path from where to load the png |
| initWithFile(plistFile: `string`) → `boolean` | — |
| initWithTotalParticles(numberOfParticles: `number`) → `boolean` | Initializes a system with a fixed number of particles |
| isActive() → `boolean` | Return ParticleSystem is active |
| isAutoRemoveOnFinish() → `boolean` | return whether or not the node will be auto-removed when it has no particles left. |
| isBlendAdditive() → `boolean` | whether or not the particles are using blend additive. |
| isFull() → `boolean` | whether or not the system is full |
| isOpacityModifyRGB() → `boolean` | does the alpha value modify color getter |
| listenBackToForeground(obj: `cc.Class`) → `any` | listen the event that coming to foreground on Android (An empty function for native) |
| postStep() → `any` | should be overridden by subclasses |
| resetSystem() → `any` | Kill all living particles. |
| setAngle(angle: `number`) → `any` | angle of each particle setter |
| setAngleVar(angleVar: `any`) → `any` | angle variance of each particle setter |
| setAtlasIndex(atlasIndex: `number`) → `any` | set index of system in batch node array |
| setAutoRemoveOnFinish(isAutoRemoveOnFinish: `boolean`) → `any` | set whether or not the node will be auto-removed when it has no particles left. |
| setBatchNode(batchNode: `cc.ParticleBatchNode`) → `any` | set weak reference to the cc.SpriteBatchNode that renders the cc.Sprite |
| setBlendAdditive(isBlendAdditive: `boolean`) → `any` | whether or not the particles are using blend additive. |
| setBlendFunc(src: `number`, dst: `number`) → `any` | set BlendFunc of Particle System |
| setDisplayFrame(spriteFrame: `cc.SpriteFrame`) → `any` | Sets a new CCSpriteFrame as particle. |
| setDrawMode(drawMode: `number`) → `any` | DrawMode of ParticleSystem setter (Canvas Mode only) |
| setDuration(duration: `number`) → `any` | set run seconds of the emitter |
| setEmissionRate(emissionRate: `number`) → `any` | set emission rate of the particles |
| setEmitterMode(emitterMode: `number`) → `any` | Switch between different kind of emitter modes: |
| setEndColor(endColor: `cc.Color`) → `any` | set end color and end color variation of each particle |
| setEndColorVar(endColorVar: `cc.Color`) → `any` | set end color variance of each particle |
| setEndRadius(endRadius: `number`) → `any` | ending radius of the particles setter. Only available in 'Radius' mode. |
| setEndRadiusVar(endRadiusVar: `any`) → `any` | ending radius variance of the particles setter. Only available in 'Radius' mode. |
| setEndSize(endSize: `any`) → `any` | set end size in pixels of each particle |
| setEndSizeVar(endSizeVar: `number`) → `any` | set end size variance in pixels of each particle |
| setEndSpin(endSpin: `number`) → `any` | set end angle of each particle |
| setEndSpinVar(endSpinVar: `number`) → `any` | set end angle variance of each particle |
| setGravity(gravity: `cc.Point`) → `any` | Gravity of emitter setter |
| setLife(life: `number`) → `any` | life of each particle setter |
| setLifeVar(lifeVar: `number`) → `any` | life variance of each particle setter |
| setOpacityModifyRGB(newValue?: `any`) → `any` | does the alpha value modify color setter |
| setParticleCount(particleCount: `number`) → `any` | Quantity of particles setter |
| setPositionType(positionType: `number`) → `any` | set particles movement type: Free or Grouped |
| setPosVar(posVar: `cc.Point`) → `any` | Position variance of the emitter setter |
| setRadialAccel(radialAccel: `number`) → `any` | radial acceleration of each particle setter. Only available in 'Gravity' mode. |
| setRadialAccelVar(radialAccelVar: `number`) → `any` | radial acceleration variance of each particle setter. Only available in 'Gravity' mode. |
| setRotatePerSecond(degrees: `number`) → `any` | set Number of degress to rotate a particle around the source pos per second. Only available in 'Radius' mode. |
| setRotatePerSecondVar(degrees: `any`) → `any` | Variance in degrees for rotatePerSecond setter. Only available in 'Radius' mode. |
| setRotation(newRotation?: `any`) → `any` | — |
| setRotationIsDir(t: `boolean`) → `any` | set the rotation of each particle to its direction Only available in 'Gravity' mode. |
| setScale(scale?: `any`, scaleY?: `any`) → `any` | — |
| setScaleX(newScaleX?: `any`) → `any` | — |
| setScaleY(newScaleY?: `any`) → `any` | — |
| setShapeType(shapeType: `number`) → `any` | ShapeType of ParticleSystem setter (Canvas Mode only) |
| setSourcePosition(sourcePosition: `any`) → `any` | sourcePosition of the emitter setter |
| setSpeed(speed: `number`) → `any` | Speed of each particle setter |
| setSpeedVar(speedVar: `number`) → `any` | speed variance of each particle setter. Only available in 'Gravity' mode. |
| setStartColor(startColor: `cc.Color`) → `any` | get start color of each particle |
| setStartColorVar(startColorVar: `cc.Color`) → `any` | set start color variance of each particle |
| setStartRadius(startRadius: `number`) → `any` | starting radius of the particles setter. Only available in 'Radius' mode. |
| setStartRadiusVar(startRadiusVar: `number`) → `any` | starting radius variance of the particles setter. Only available in 'Radius' mode. |
| setStartSize(startSize: `number`) → `any` | set start size in pixels of each particle |
| setStartSizeVar(startSizeVar: `number`) → `any` | set size variance in pixels of each particle |
| setStartSpin(startSpin: `number`) → `any` | set initial angle of each particle |
| setStartSpinVar(startSpinVar: `number`) → `any` | set initial angle variance of each particle |
| setTangentialAccel(tangentialAccel: `number`) → `any` | Tangential acceleration of each particle setter. Only available in 'Gravity' mode. |
| setTangentialAccelVar(tangentialAccelVar: `number`) → `any` | tangential acceleration variance of each particle setter. Only available in 'Gravity' mode. |
| setTexture(texture: `cc.Texture2D`) → `any` | set Texture of Particle System |
| setTextureWithRect(texture: `cc.Texture2D`, rect: `cc.Rect`) → `any` | Sets a new texture with a rect. The rect is in Points. |
| setTotalParticles(tp: `number`) → `any` | set maximum particles of the system |
| stopSystem() → `any` | stop emitting particles. Running particles will continue to run until they die |
| update(dt: `number`) → `any` | update emitter's status |
| updateQuadWithParticle(particle: `cc.Particle`, newPosition: `cc.Point`) → `any` | should be overridden by subclasses |
| updateWithNoTime() → `any` | update emitter's status (dt = 0) |

## `cc.ParticleSystem.ModeA`

Mode A: gravity, direction, radial accel, tangential accel

> Defined in `src/cocos2d/particle/CCParticleSystem.js`

**Constructor**:new cc.ParticleSystem.ModeA(gravity?: `cc.Point`, speed?: `number`, speedVar?: `number`, tangentialAccel?: `number`, tangentialAccelVar?: `number`, radialAccel?: `number`, radialAccelVar?: `number`, rotationIsDir?: `boolean`)

**Properties**

| Signature | Description |
| --- | --- |
| gravity: `any` | Gravity value. Only available in 'Gravity' mode. |
| radialAccel: `any` | radial acceleration of each particle. Only available in 'Gravity' mode. |
| radialAccelVar: `any` | radial acceleration variance of each particle. Only available in 'Gravity' mode. |
| rotationIsDir: `any` | set the rotation of each particle to its direction Only available in 'Gravity' mode. |
| speed: `any` | speed of each particle. Only available in 'Gravity' mode. |
| speedVar: `any` | speed variance of each particle. Only available in 'Gravity' mode. |
| tangentialAccel: `any` | tangential acceleration of each particle. Only available in 'Gravity' mode. |
| tangentialAccelVar: `any` | tangential acceleration variance of each particle. Only available in 'Gravity' mode. |

## `cc.ParticleSystem.ModeB`

Mode B: radius mode

> Defined in `src/cocos2d/particle/CCParticleSystem.js`

**Constructor**:new cc.ParticleSystem.ModeB(startRadius?: `number`, startRadiusVar?: `number`, endRadius?: `number`, endRadiusVar?: `number`, rotatePerSecond?: `number`, rotatePerSecondVar?: `number`)

**Properties**

| Signature | Description |
| --- | --- |
| endRadius: `any` | The ending radius of the particles. Only available in 'Radius' mode. |
| endRadiusVar: `any` | The ending radius variance of the particles. Only available in 'Radius' mode. |
| rotatePerSecond: `any` | Number of degress to rotate a particle around the source pos per second. Only available in 'Radius' mode. |
| rotatePerSecondVar: `any` | Variance in degrees for rotatePerSecond. Only available in 'Radius' mode. |
| startRadius: `any` | The starting radius of the particles. Only available in 'Radius' mode. |
| startRadiusVar: `any` | The starting radius variance of the particles. Only available in 'Radius' mode. |

## `cc.PNGReader`

A png file reader

> Defined in `src/cocos2d/particle/CCPNGReader.js`

**Constructor**:new cc.PNGReader()

**Methods**

| Signature | Description |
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

cc.tiffReader is a singleton object, it's a tiff file reader, it can parse byte array to draw into a canvas

> Defined in `src/cocos2d/particle/CCTIFFReader.js`

**Methods**

| Signature | Description |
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

## Global Functions

| Signature | Description |
| --- | --- |
| cc.ParticleBatchNode.CanvasRenderCmd() → `any` | cc.ParticleBatchNode's rendering objects of Canvas |
| cc.ParticleBatchNode.create(fileImage: `string \| cc.Texture2D`, capacity: `number`) → `cc.ParticleBatchNode` | initializes the particle system with the name of a file on disk (for a list of supported formats look at the cc.Texture2D class), a capacity of particles **Deprecated**:since v3.0 please use new cc.ParticleBatchNode(filename, capacity) instead. |
| cc.ParticleBatchNode.WebGLRenderCmd() → `any` | cc.ParticleBatchNode's rendering objects of WebGL |
| cc.ParticleExplosion.create() → `cc.ParticleExplosion` | Create an explosion particle system **Deprecated**:since v3.0 please use new cc.ParticleExplosion() instead. |
| cc.ParticleFire.create() → `cc.ParticleFire` | Create a fire particle system **Deprecated**:since v3.0 please use new cc.ParticleFire() instead |
| cc.ParticleFireworks.create() → `cc.ParticleFireworks` | Create a fireworks particle system **Deprecated**:since v3.0 please use new cc.ParticleFireworks() instead. |
| cc.ParticleFlower.create() → `cc.ParticleFlower` | Create a flower particle system **Deprecated**:since v3.0 please use new cc.ParticleFlower() instead. |
| cc.ParticleGalaxy.create() → `cc.ParticleGalaxy` | Create a galaxy particle system **Deprecated**:since v3.0 please use new cc.OarticleGalaxy() instead. |
| cc.ParticleMeteor.create() → `cc.ParticleMeteor` | Create a meteor particle system **Deprecated**:since v3.0 please use new cc.ParticleMeteor() instead. |
| cc.ParticleRain.create() → `cc.ParticleRain` | Create a rain particle system **Deprecated**:since v3.0 please use cc.ParticleRain() instead. |
| cc.ParticleSmoke.create() → `cc.ParticleSmoke` | Create a smoke particle system **Deprecated**:since v3.0 please use new cc.ParticleSmoke() instead. |
| cc.ParticleSnow.create() → `cc.ParticleSnow` | Create a snow particle system **Deprecated**:since v3.0 please use new cc.ParticleSnow() instead. |
| cc.ParticleSpiral.create() → `cc.ParticleSpiral` | Create a spiral particle system **Deprecated**:since v3.0 please use new cc.ParticleSpiral() instead. |
| cc.ParticleSun.create() → `cc.ParticleSun` | Create a sun particle system **Deprecated**:since v3.0 please use new cc.ParticleSun() instead. |
| cc.ParticleSystem.CanvasRenderCmd() → `any` | — |
| cc.ParticleSystem.create(plistFile: `string \| number`) → `cc.ParticleSystem` | return the string found by key in dict. **Deprecated**:since v3.0 please use new cc.ParticleSysytem(plistFile) instead. |
| cc.ParticleSystem.createWithTotalParticles(plistFile: `string \| number`) → `cc.ParticleSystem` | return the string found by key in dict. **Deprecated**:since v3.0 please use new cc.ParticleSysytem(plistFile) instead. |
| cc.ParticleSystem.WebGLRenderCmd() → `any` | ParticleSystem's WebGL render command |

## Constants & Variables

| Name | Type | Description |
| --- | --- | --- |
| `cc.PARTICLE_DEFAULT_CAPACITY` | `number` | paticle default capacity |
| `cc.Particle.TemporaryPoints` | `any[]` | Array of Point instances used to optimize particle updates |
| `cc.ParticleSystem.BALL_SHAPE` | `number` | Ball Shape for ShapeMode of Particle |
| `cc.ParticleSystem.DURATION_INFINITY` | `number` | The Particle emitter lives forever |
| `cc.ParticleSystem.MODE_GRAVITY` | `number` | Gravity mode (A mode) |
| `cc.ParticleSystem.MODE_RADIUS` | `number` | Radius mode (B mode) |
| `cc.ParticleSystem.SHAPE_MODE` | `number` | Shape Mode of Particle Draw |
| `cc.ParticleSystem.STAR_SHAPE` | `number` | Star Shape for ShapeMode of Particle |
| `cc.ParticleSystem.START_RADIUS_EQUAL_TO_END_RADIUS` | `number` | The starting radius of the particle is equal to the ending radius |
| `cc.ParticleSystem.START_SIZE_EQUAL_TO_END_SIZE` | `number` | The starting size of the particle is equal to the ending size |
| `cc.ParticleSystem.TEXTURE_MODE` | `number` | Texture Mode of Particle Draw |
| `cc.ParticleSystem.TYPE_FREE` | `number` | Living particles are attached to the world and are unaffected by emitter repositioning. |
| `cc.ParticleSystem.TYPE_GROUPED` | `number` | Living particles are attached to the emitter and are translated along with it. |
| `cc.ParticleSystem.TYPE_RELATIVE` | `number` | Living particles are attached to the world but will follow the emitter repositioning. |
