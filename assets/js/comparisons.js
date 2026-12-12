/* Comparisons use stored configurations and kinetic solutions. */
(() => {
  'use strict';
  const find = id => document.getElementById(id);
  if (find('liquid-demo')) {
    const svg = find('liquid-graph');
    const { r, cases } = window.SITE_DATA.liquid;
    const buttons = find('liquid-demo').querySelectorAll('button');
    let name = 'more', iso = 'D';
    function draw() {
      const selected = cases.find(c => c.name === name);
      const base = cases.find(c => c.name === 'original');
      const values = selected[iso];
      const peak = Math.max(...values.filter((_, i) => r[i] <= 4.9));
      const pos = r[values.indexOf(peak)];
      find('donors').textContent = selected.N + selected.O;
      find('maximum').textContent = pos.toFixed(2) + ' Å';
      find('liquid-note').textContent = selected.turned + ' of 659 methanol molecules rotated. Of the qualifying donors, ' +
        selected.N + ' point to nitrogen and ' + selected.O + ' to oxygen.';
      buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.iso === iso || b.dataset.case === name)));
      const width = Math.max(268,Math.round(svg.getBoundingClientRect().width));
      const left = 44, right = width - 17;
      const x = d => left + (right-left)*(d-3.5)/2.5;
      const y = v => 25 + 173*(.2-v)/.3;
      svg.replaceChildren();
      svg.setAttribute('viewBox','0 0 '+width+' 244');
      const add = (tag, attrs, content) => {
        const elem = document.createElementNS('http://www.w3.org/2000/svg',tag);
        Object.entries(attrs).forEach(([a,v]) => elem.setAttribute(a,v));
        if (content !== undefined) elem.textContent = content;
        svg.appendChild(elem);
      };
      add('title', {}, 'Simulated g(r) − 1, with a peak at '+pos.toFixed(2)+' Å');
      add('text',{x:left, y:13},'g(r) − 1');
      for (let i = -2; i <= 4; i++) {
        const a = i/20;
        add('line',{x1:left,x2:right,y1:y(a),y2:y(a),stroke:i===0?'#9ca5aa':'#e4e5e1'});
        add('text',{x:left-6, y:y(a)+4,'text-anchor':'end'},a===0?'0':a.toFixed(2).replace('-','−'));
      }
      for (const a of [3.5,4,4.5,5,5.5,6]) add('text',{x:x(a),y:216,'text-anchor':'middle'},a.toFixed(1));
      add('text',{x:(right+left)/2,y:239,'text-anchor':'middle'},'Pair distance (Å)');
      const points = list => list.map((v,i)=>x(r[i]).toFixed(2)+','+y(v).toFixed(2)).join(' ');
      add('polyline',{points:points(values),fill:'none',stroke:'#00707c','stroke-width':2.7});
      add('polyline',{points:points(base[iso]),fill:'none',stroke:'#9f450e','stroke-width':1.65,'stroke-dasharray':'6 4'});
      add('line',{x1:x(pos),x2:x(pos),y1:y(peak),y2:y(-.1),stroke:'#00707c','stroke-dasharray':'2 4'});
      add('circle',{cx:x(pos),cy:y(peak),r:4.3,fill:'#00707c',stroke:'white','stroke-width':1.5});
      add('text',{x:x(pos)+10,y:y(peak)-5,fill:'#00707c','font-weight':600},pos.toFixed(2)+' Å');
    }
    buttons.forEach(b=>b.addEventListener('click',()=>{
      name=b.dataset.case || name;
      iso=b.dataset.iso || iso;
      draw();
    }));
    draw();
    if ('ResizeObserver' in window) new ResizeObserver(draw).observe(find('liquid-demo'));
    else window.addEventListener('resize',draw);
  }
  if (find('sodium-demo')) {
    const slider = find('temperature');
    const names = ['Reference site','With a competing flat site','With two additional steps assumed'];
    const labels = ['Open dimer','Ring family','Salt','Other'];
    const buttons = document.querySelectorAll('.temps button');
    const percent = v => v === 0 ? '0%' : v < .01 ? '<0.01%' : v.toFixed(v < .1 || v > 99.9 ? 3 : 2)+'%';
    function render() {
      const temp = slider.value;
      find('temp-out').textContent = temp + ' K';
      slider.setAttribute('aria-valuetext',temp + ' kelvin');
      buttons.forEach(b=>b.setAttribute('aria-pressed', String(b.textContent===temp)));
      const target = find('population');
      target.replaceChildren();
      window.SITE_DATA.sodium[temp].forEach((row,i)=>{
        const values = [...row, Math.max(0,100-row.reduce((a,b)=>a+b))];
        const group = document.createElement('div');
        const heading = document.createElement('strong');
        heading.textContent = names[i];
        const bar = document.createElement('div');
        bar.className='fractions';
        bar.setAttribute('role','img');
        bar.setAttribute('aria-label',values.map((v,k)=>labels[k]+' '+percent(v)).join(', '));
        values.forEach((v,k)=>{
          const span=document.createElement('span');
          span.style.width = v + '%';
          span.title = labels[k]+' '+percent(v);
          bar.appendChild(span);
        });
        const summary = document.createElement('div');
        summary.className='percentages';
        summary.textContent=values.map((v,k)=> k<2 || v>=.01 ? labels[k]+' '+percent(v) : '').filter(Boolean).join('  ·  ');
        group.append(heading,bar,summary);
        target.appendChild(group);
      });
    }
    slider.addEventListener('input',render);
    buttons.forEach(b=>b.addEventListener('click',()=>{slider.value=b.textContent;render();}));
    render();
  }
})();
