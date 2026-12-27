class CrystalAgent {
    constructor(scene){this.scene=scene;this.layers=[];this.rotationSpeed={x:0.002,y:0.003,z:0.001};this.pulsePhase=0;this.isRotating=true;this.isPulsing=true;this.init();}
    init(){
        const g=new THREE.IcosahedronGeometry(1.5,0);
        const scales=[1.0,0.5,0.25,0.125], colors=[0x2E1A47,0x1A3A6B,0x00D4FF,0xFF69B4];
        for(let i=0;i<scales.length;i++){const l=this.createLayer(g,scales[i],colors[i],i);this.layers.push(l);this.scene.add(l.mesh);}
        this.addInnerGlow();
    }
    createLayer(geometry,scale,color,index){
        const sg=geometry.clone();sg.scale(scale,scale,scale);
        const m=new THREE.MeshPhongMaterial({color,transparent:true,opacity:0.3+index*0.15,shininess:100,specular:0xffffff,side:THREE.DoubleSide});
        const wm=new THREE.MeshBasicMaterial({color:0xffffff,wireframe:true,transparent:true,opacity:0.3});
        const mesh=new THREE.Mesh(sg,m);mesh.add(new THREE.Mesh(sg,wm));
        return {mesh,baseOpacity:0.3+index*0.15,scale,color};
    }
    addInnerGlow(){
        const lc=[0xFFF5E6,0x00D4FF,0xFF69B4];
        for(let i=0;i<3;i++){const l=new THREE.PointLight(lc[i],1,3);const a=(i/3)*Math.PI*2;l.position.set(Math.cos(a)*0.5,Math.sin(a)*0.5,0);this.scene.add(l);}
    }
    update(time){
        if(this.isRotating)for(const l of this.layers){l.mesh.rotation.x+=this.rotationSpeed.x;l.mesh.rotation.y+=this.rotationSpeed.y;l.mesh.rotation.z+=this.rotationSpeed.z;}
        if(this.isPulsing){
            this.pulsePhase+=0.015;const pf=0.7+0.3*Math.sin(this.pulsePhase);
            for(const l of this.layers)l.mesh.material.opacity=l.baseOpacity*pf;
            return pf;
        }return 1.0;
    }
    toggleRotation(){this.isRotating=!this.isRotating;}
    togglePulse(){this.isPulsing=!this.isPulsing;}
    flash(){for(const l of this.layers){l.mesh.material.emissive=new THREE.Color(0xffffff);l.mesh.material.emissiveIntensity=2;setTimeout(()=>{l.mesh.material.emissive=new THREE.Color(0x000000);l.mesh.material.emissiveIntensity=0;},500);}}
    reset(){this.isRotating=true;this.isPulsing=true;this.pulsePhase=0;for(const l of this.layers){l.mesh.rotation.set(0,0,0);l.mesh.material.opacity=l.baseOpacity;}}
}
