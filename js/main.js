class CrystalApp {
    constructor(){this.init();this.setupEventListeners();this.animate();}
    init(){
        this.scene=new THREE.Scene();
        this.camera=new THREE.PerspectiveCamera(75,window.innerWidth/window.innerHeight,0.1,1000);this.camera.position.z=4;
        this.renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});this.renderer.setSize(window.innerWidth,window.innerHeight);this.renderer.setClearColor(0x0A1628,1);
        document.getElementById('canvas-container').appendChild(this.renderer.domElement);
        this.setupLighting();
        this.crystal=new CrystalAgent(this.scene);
        this.particles=new ParticleSystem(this.scene,200);
    }
    setupLighting(){
        this.scene.add(new THREE.AmbientLight(0x0A1628,0.5));
        const d=new THREE.DirectionalLight(0xF0F8FF,0.8);d.position.set(5,5,5);this.scene.add(d);
        const p=new THREE.PointLight(0x00D4FF,0.5,10);p.position.set(-3,2,3);this.scene.add(p);
    }
    setupEventListeners(){
        const s=this;
        document.addEventListener('mousemove',e=>{s.mouseX=(e.clientX/window.innerWidth)*2-1;s.mouseY=-(e.clientY/window.innerHeight)*2+1;s.camera.position.x+=(s.mouseX*0.5-s.camera.position.x)*0.05;s.camera.position.y+=(s.mouseY*0.5-s.camera.position.y)*0.05;s.camera.lookAt(s.scene.position);});
        document.addEventListener('click',()=>{s.crystal.flash();s.particles.flash();});
        document.getElementById('btn-pulse').addEventListener('click',()=>s.crystal.togglePulse());
        document.getElementById('btn-rotate').addEventListener('click',()=>s.crystal.toggleRotation());
        document.getElementById('btn-reset').addEventListener('click',()=>s.crystal.reset());
        window.addEventListener('resize',()=>{s.camera.aspect=window.innerWidth/window.innerHeight;s.camera.updateProjectionMatrix();s.renderer.setSize(window.innerWidth,window.innerHeight);});
    }
    animate(){requestAnimationFrame(()=>this.animate());const t=Date.now()*0.001;const pf=this.crystal.update(t);this.particles.update(t,pf);this.renderer.render(this.scene,this.camera);}
}
document.addEventListener('DOMContentLoaded',()=>new CrystalApp());
