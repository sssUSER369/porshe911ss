class ParticleSystem {
    constructor(scene, count = 200) {
        this.scene = scene; this.count = count; this.particles = []; this.init();
    }
    init() {
        this.geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(this.count * 3);
        const colors = new Float32Array(this.count * 3);
        for (let i = 0; i < this.count; i++) {
            const r = Math.random() * 1.3, theta = Math.random() * Math.PI * 2, phi = Math.acos(2 * Math.random() - 1);
            positions[i*3] = r*Math.sin(phi)*Math.cos(theta);
            positions[i*3+1] = r*Math.sin(phi)*Math.sin(theta);
            positions[i*3+2] = r*Math.cos(phi);
            if(Math.random()<0.5){colors[i*3]=0.94;colors[i*3+1]=0.97;colors[i*3+2]=1.0;}
            else{colors[i*3]=0.0;colors[i*3+1]=0.83;colors[i*3+2]=1.0;}
            this.particles.push({position:new THREE.Vector3(positions[i*3],positions[i*3+1],positions[i*3+2]),velocity:new THREE.Vector3((Math.random()-0.5)*0.001,(Math.random()-0.5)*0.001,(Math.random()-0.5)*0.001),originalPos:new THREE.Vector3(positions[i*3],positions[i*3+1],positions[i*3+2])});
        }
        this.geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        this.geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        this.material = new THREE.PointsMaterial({size:2,vertexColors:true,transparent:true,opacity:0.6,blending:THREE.AdditiveBlending,sizeAttenuation:true});
        this.points = new THREE.Points(this.geometry, this.material);
        this.scene.add(this.points);
    }
    update(time, pulseFactor) {
        const positions = this.geometry.attributes.position.array;
        for(let i=0;i<this.count;i++){
            const p=this.particles[i]; p.position.add(p.velocity);
            if(p.position.distanceTo(p.originalPos)>0.3)p.velocity.multiplyScalar(-0.5);
            const s=1+(pulseFactor-1)*0.2;
            positions[i*3]=p.position.x*s; positions[i*3+1]=p.position.y*s; positions[i*3+2]=p.position.z*s;
        }
        this.geometry.attributes.position.needsUpdate=true;
        this.material.opacity=0.4+pulseFactor*0.3;
    }
    flash(){this.material.size=5;setTimeout(()=>{this.material.size=2;},300);}
}
