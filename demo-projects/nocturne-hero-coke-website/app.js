(function(){
  'use strict';

  var imageBase = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/';
  var products = [
    {id:'night-brew',name:'Night Brew',tag:'Slow steeped',description:'Bold, smooth cold brew coffee, crafted for late hours.',price:4.50,image:'hf_20261207_100911_51b2fc42-b0ba-407a-9eeb-28b15bf816d4.png',alt:'Nocturne Night Brew with iced coffee and coffee beans'},
    {id:'cold-cream',name:'Cold Cream',tag:'Sweet cream',description:'Silky vanilla cream swirled into our slow cold brew.',price:4.75,image:'hf_20261207_100950_60a756f6-7fc8-4ccd-9cbd-0de684c1e8c1.png',alt:'Nocturne Cold Cream with iced coffee and vanilla'},
    {id:'caramel-dusk',name:'Caramel Dusk',tag:'Salted caramel',description:'Golden caramel folded into dark, velvety cold brew.',price:4.75,image:'hf_20261207_100953_8fcb15c8-0bf8-42f4-9af1-5aa97c9dafa4.png',alt:'Nocturne Caramel Dusk with iced coffee and caramel'}
  ];
  var storageKey = 'nocturne-cart-v1';
  var currency = new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'});

  function imageUrl(file,width){
    return 'https://images.higgs.ai/?default=1&output=webp&url='+encodeURIComponent(imageBase+file)+'&w='+width+'&q=85';
  }
  function readCart(){
    var raw=localStorage.getItem(storageKey);
    if(!raw) return [];
    try{
      var value=JSON.parse(raw);
      if(!Array.isArray(value)) throw new TypeError('Cart data must be an array.');
      return value.filter(function(item){
        return item && products.some(function(product){return product.id===item.id;}) &&
          Number.isInteger(item.quantity) && item.quantity>0;
      });
    }catch(error){
      console.error('Unable to read saved Nocturne cart.',error);
      return [];
    }
  }
  function saveCart(cart){
    localStorage.setItem(storageKey,JSON.stringify(cart));
    updateCartCount(cart);
    renderCart(cart);
  }
  function updateCartCount(cart){
    var count=cart.reduce(function(sum,item){return sum+item.quantity;},0);
    document.querySelectorAll('.cart,.site-cart').forEach(function(link){
      var badge=link.querySelector('.badge');
      if(count){
        if(!badge){badge=document.createElement('span');badge.className='badge';link.appendChild(badge);}
        badge.textContent=String(count);
      }else if(badge){badge.remove();}
      link.setAttribute('aria-label','Cart, '+count+' item'+(count===1?'':'s'));
    });
  }
  function animateCart(){
    document.querySelectorAll('.cart,.site-cart').forEach(function(link){
      if(link.closest('.hero') || !link.animate) return;
      link.animate([
        {transform:'scale(1)'},
        {transform:'scale(1.13,.88)',offset:.3},
        {transform:'scale(.96,1.08)',offset:.62},
        {transform:'scale(1)'}
      ],{duration:420,easing:'ease-out'});
    });
  }
  function addToCart(id){
    var product=products.find(function(item){return item.id===id;});
    if(!product){console.error('Unknown product cannot be added to cart:',id);return;}
    var cart=readCart();
    var existing=cart.find(function(item){return item.id===id;});
    if(existing) existing.quantity+=1;
    else cart.push({id:id,quantity:1});
    saveCart(cart);
    animateCart();
  }
  function productCard(product){
    return '<article class="product-card">'+
      '<img class="product-image" src="'+imageUrl(product.image,900)+'" alt="'+product.alt+'" loading="lazy" width="900" height="800">'+
      '<div class="product-info"><span class="page-eyebrow">'+product.tag+'</span>'+
      '<h3>'+product.name+'</h3><p>'+product.description+'</p>'+
      '<div class="product-meta"><span class="product-price">'+currency.format(product.price)+'</span>'+
      '<button class="add-button" type="button" data-add-to-cart="'+product.id+'">Add to cart</button></div></div></article>';
  }
  function renderProducts(){
    var all=document.querySelector('[data-product-grid]');
    var recommendations=document.querySelector('[data-recommendation-grid]');
    var featured=document.getElementById('featured-products');
    if(all){
      var term=new URLSearchParams(window.location.search).get('q');
      var visible=term?products.filter(function(product){
        return (product.name+' '+product.tag+' '+product.description).toLowerCase().indexOf(term.toLowerCase())!==-1;
      }):products;
      all.innerHTML=visible.length?visible.map(productCard).join(''):'<p class="empty-cart">No brews matched that search. Try another flavour or browse all brews.</p>';
    }
    if(recommendations) recommendations.innerHTML=products.map(productCard).join('');
    if(featured) featured.innerHTML=products.map(productCard).join('');
  }
  function renderCart(cart){
    var root=document.querySelector('[data-cart-items]');
    if(!root) return;
    var summary=document.querySelector('[data-cart-summary]');
    if(!cart.length){
      root.innerHTML='<div class="empty-cart">Your cart is taking a quiet moment.<br><a href="products.html">Explore the brews</a></div>';
      if(summary) summary.hidden=true;
      return;
    }
    if(summary) summary.hidden=false;
    root.innerHTML=cart.map(function(item){
      var product=products.find(function(entry){return entry.id===item.id;});
      return '<article class="cart-item" data-cart-item="'+product.id+'">'+
        '<img src="'+imageUrl(product.image,360)+'" alt="'+product.alt+'" width="100" height="92">'+
        '<div><h2>'+product.name+'</h2><p>'+currency.format(product.price)+' each</p>'+
        '<div class="quantity-controls"><button type="button" data-quantity="-1" aria-label="Remove one '+product.name+'">−</button>'+
        '<span>'+item.quantity+'</span><button type="button" data-quantity="1" aria-label="Add one '+product.name+'">+</button></div></div>'+
        '<button class="remove-item" type="button" data-remove-item>Remove</button></article>';
    }).join('');
    var subtotal=cart.reduce(function(sum,item){
      var product=products.find(function(entry){return entry.id===item.id;});
      return sum+product.price*item.quantity;
    },0);
    var subtotalNode=document.querySelector('[data-subtotal]');
    var totalNode=document.querySelector('[data-total]');
    if(subtotalNode) subtotalNode.textContent=currency.format(subtotal);
    if(totalNode) totalNode.textContent=currency.format(subtotal);
  }
  function changeQuantity(id,delta){
    var cart=readCart();
    var item=cart.find(function(entry){return entry.id===id;});
    if(!item) return;
    item.quantity+=delta;
    saveCart(cart.filter(function(entry){return entry.quantity>0;}));
  }

  renderProducts();
  var cart=readCart();
  updateCartCount(cart);
  renderCart(cart);

  document.addEventListener('click',function(event){
    var add=event.target.closest('[data-add-to-cart]');
    if(add){addToCart(add.getAttribute('data-add-to-cart'));return;}
    var quantity=event.target.closest('[data-quantity]');
    if(quantity){
      var item=quantity.closest('[data-cart-item]');
      changeQuantity(item.getAttribute('data-cart-item'),Number(quantity.getAttribute('data-quantity')));
      return;
    }
    var remove=event.target.closest('[data-remove-item]');
    if(remove){
      var row=remove.closest('[data-cart-item]');
      saveCart(readCart().filter(function(entry){return entry.id!==row.getAttribute('data-cart-item');}));
    }
  });
  document.addEventListener('nocturne:add-to-cart',function(event){addToCart(event.detail.id);});
  document.querySelectorAll('.menu-toggle').forEach(function(button){
    button.addEventListener('click',function(){
      var nav=button.parentElement.querySelector('.links,.site-links');
      if(!nav) return;
      var open=nav.classList.toggle('open');
      button.setAttribute('aria-expanded',String(open));
      button.setAttribute('aria-label',open?'Close navigation':'Open navigation');
    });
  });
  document.querySelectorAll('.search,.site-search').forEach(function(control){
    if(control.tagName==='INPUT'){
      control.addEventListener('keydown',function(event){
        if(event.key==='Enter' && control.value.trim()) window.location.href='products.html?q='+encodeURIComponent(control.value.trim());
      });
    }else{
      control.addEventListener('click',function(){
        var term=window.prompt('What are you looking for?');
        if(term && term.trim()) window.location.href='products.html?q='+encodeURIComponent(term.trim());
      });
    }
  });
  document.querySelectorAll('.product-card').forEach(function(card){
    card.addEventListener('pointermove',function(event){
      if(event.pointerType==='touch') return;
      var rect=card.getBoundingClientRect();
      var x=(event.clientX-rect.left)/rect.width-.5;
      var y=(event.clientY-rect.top)/rect.height-.5;
      card.style.setProperty('--tilt-x',(-y*5).toFixed(2)+'deg');
      card.style.setProperty('--tilt-y',(x*5).toFixed(2)+'deg');
    });
    card.addEventListener('pointerleave',function(){
      card.style.setProperty('--tilt-x','0deg');
      card.style.setProperty('--tilt-y','0deg');
    });
  });
  var contactForm=document.querySelector('[data-contact-form]');
  if(contactForm){
    contactForm.addEventListener('submit',function(event){
      event.preventDefault();
      var feedback=contactForm.querySelector('.form-feedback');
      feedback.textContent='Thanks for reaching out. This demo form is ready to connect to your inbox.';
      contactForm.reset();
    });
  }
  var checkout=document.querySelector('[data-checkout]');
  if(checkout){
    checkout.addEventListener('click',function(event){
      event.preventDefault();
      var feedback=document.querySelector('[data-checkout-feedback]');
      feedback.textContent='Checkout is a demo and is not connected to payment processing.';
    });
  }
})();
