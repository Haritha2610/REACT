import {ArrowRight, CircleCheck, Sparkles,Tag} from "lucide-react";
 export default function Hero(){
    return(
        <section>
            <div>
                <div>
                    <span>
                        <Sparkles />New season.upto 54% off..
                        <h1>Everyday Essentials,<em>delivered smart</em></h1>
                        <p>shoes,watches,audio and more-- hand picked faily prices and at door step 2/3 days.</p>
                      </span>  
                        <div>
                            <a href="/Products">Shop now<ArrowRight /></a>
                            <a href="/Products?sort=discount">View Deals </a>    
                        </div>
                        <div>
                            <span>
                              <CircleCheck /> Free delivery over ₹999
                            </span>
                             <span>
                              <CircleCheck />  7-days to returns
                            </span>
                             <span>
                              <CircleCheck />  secure checkout
                            </span>
                        </div>
                    </div>
                    <div>
                        <div>
                            <img src="https://images.unsplash.com/photo-1618354690420-1f3e5c7d8b6e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80" alt="hero" />
                        </div>
                        <div>
                            <img src="https://images.unsplash.com/photo-1618354690420-1f3e5c7d8b6e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80" alt="hero" />
                        </div>
                        <div>
                            <img src="https://images.unsplash.com/photo-1618354690420-1f3e5c7d8b6e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80" alt="hero" />
                        </div>
                        <div>
                            <span><Tag>   </Tag></span>
                            <span>Best Seller</span>
                            <strong>₹999</strong>
                        </div>
                    </div>
            </div>
        </section>
    )
 }