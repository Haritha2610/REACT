// import {ArrowRight, CircleCheck, Sparkles,Tag} from "lucide-react";
//  export default function Hero(){
//     return(
//         <section>
//             <div>
//                 <div>
//                     <span>
//                         <Sparkles />New season.upto 54% off..
//                         <h1>Everyday Essentials,<em>delivered smart</em></h1>
//                         <p>shoes,watches,audio and more-- hand picked faily prices and at door step 2/3 days.</p>
//                       </span>  
//                         <div>
//                             <a href="/Products">Shop now<ArrowRight /></a>
//                             <a href="/Products?sort=discount">View Deals </a>    
//                         </div>
//                         <div>
//                             <span>
//                               <CircleCheck /> Free delivery over ₹999
//                             </span>
//                              <span>
//                               <CircleCheck />  7-days to returns
//                             </span>
//                              <span>
//                               <CircleCheck />  secure checkout
//                             </span>
//                         </div>
//                     </div>
//                     <div>
//                         <div>
//                             <img src="https://images.unsplash.com/photo-1618354690420-1f3e5c7d8b6e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80" alt="hero" />
//                         </div>
//                         <div>
//                             <img src="https://images.unsplash.com/photo-1618354690420-1f3e5c7d8b6e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80" alt="hero" />
//                         </div>
//                         <div>
//                             <img src="https://images.unsplash.com/photo-1618354690420-1f3e5c7d8b6e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80" alt="hero" />
//                         </div>
//                         <div>
//                             <span><Tag>   </Tag></span>
//                             <span>Best Seller</span>
//                             <strong>₹999</strong>
//                         </div>
//                     </div>
//             </div>
//         </section>
//     )
// //  }
// import React from "react";

// function Hero() {
//   return (
//     <section className="hero" id="home">

//       <div className="hero-content">

//         <span className="offer">
//           ✨ New season · up to 45% off
//         </span>

//         <h1>
//           Everyday essentials,
//           <br />
//           <span>delivered smart.</span>
//         </h1>

//         <p>
//           Shoes, watches, audio and more – hand-picked,
//           fairly priced and at your door in 2–4 days.
//         </p>

//         <div className="hero-buttons">
//           <button className="shop-btn">
//             Shop now →
//           </button>

//           <button className="deal-btn">
//             View deals
//           </button>
//         </div>

//         <div className="benefits">
//           <span>✓ Free delivery over ₹999</span>
//           <span>✓ 7-day returns</span>
//           <span>✓ Secure checkout</span>
//         </div>

//       </div>

//       <div className="hero-products">

//         <div className="product shoe">
//           👟
//         </div>

//         <div className="product watch">
//           ⌚
//         </div>

//         <div className="product headphone">
//           🎧
//         </div>

//         <div className="price-card">
//           🏷️ Running Shoe
//           <h3>₹2,499</h3>
//         </div>

//       </div>

//     </section>
//   );
// }

// export default Hero;



import React from "react";
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Tag,
  Truck,
  RotateCcw,
  ShieldCheck,
  CreditCard
} from "lucide-react";

function Hero() {
  return (
    <>
      <section className="hero" id="home">

        <div className="hero-content">

          <span className="offer">
            <Sparkles size={15} />
            New season · up to 45% off
          </span>

          <h1>
            Everyday essentials,
            <br />
            <em>delivered smart.</em>
          </h1>

          <p>
            <em>Shoes, watches, audio and more - hand-picked,</em>
            fairly priced and at your door in 2/4 days.
          </p>

          <div className="hero-buttons">
            <button className="shop-btn">
              Shop now <ArrowRight size={17} />
            </button>

            <button className="deal-btn">
              View deals
            </button>
          </div>

          <div className="benefits">
            <span><CheckCircle2 /> Free delivery over ₹999</span>
            <span><CheckCircle2 /> 7-day returns</span>
            <span><CheckCircle2 /> Secure checkout</span>
          </div>

        </div>

        <div className="hero-products">

          <div className="product shoe">👟</div>
          <div className="product watch">⌚</div>
          <div className="product headphone">🎧</div>

          <div className="price-card">
            <Tag size={20} />
            <div>
              Running Shoe
              <h3>₹2,499</h3>
            </div>
          </div>

        </div>

      </section>

      <section className="features">

        <div className="feature-card">
          <Truck />
          <div>
            <h4>Free delivery</h4>
            <p>On orders above ₹999</p>
          </div>
        </div>

        <div className="feature-card">
          <RotateCcw />
          <div>
            <h4>Easy returns</h4>
            <p>7 days, no questions</p>
          </div>
        </div>

        <div className="feature-card">
          <ShieldCheck />
          <div>
            <h4>Secure checkout</h4>
            <p>Your data stays safe</p>
          </div>
        </div>

        <div className="feature-card">
          <CreditCard />
          <div>
            <h4>Cash on delivery</h4>
            <p>UPI or pay at your door</p>
          </div>
        </div>

      </section>
    </>
  );
}

export default Hero;
