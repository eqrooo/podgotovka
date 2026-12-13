addLevels('hm','l15',{
short:String.raw`
<h3>The extreme value theorem</h3>
<ul>
<li>If \(f\) is continuous on a closed bounded interval \([a,b]\), then it <b>attains</b> its maximum and minimum values on that interval.</li>
<li>Both conditions are needed: the interval is closed and the function is continuous.</li>
<li>Look for extreme values at interior points and at the endpoints of the interval.</li>
</ul>
<h3>The intermediate value theorem</h3>
<ul>
<li>If \(f\) is continuous on \([a,b]\) and \(k\) lies between \(f(a)\) and \(f(b)\), then there is \(c\in[a,b]\) with \(f(c)=k\).</li>
<li><b>Bolzano:</b> if \(f(a)\cdot f(b)\lt0\), then \(f\) has a root in \((a,b)\).</li>
</ul>
<h3>The bisection method</h3>
<ul>
<li>Take an interval whose endpoints have opposite signs of \(f\).</li>
<li>Midpoint \(m=\frac{a+b}{2}\). Keep the half where the sign changes.</li>
<li>Interval width after \(n\) steps: \(\frac{b-a}{2^n}\).</li>
</ul>
<h3>Applications</h3>
<ul>
<li>A continuous indicator that moves from below a target to above it hits the target <b>exactly</b> at least once.</li>
<li>Break-even price, <b>IRR</b> and equilibrium price are found using the same ideas.</li>
</ul>
`,
simple:String.raw`
<h2><span class="k">1</span>The main idea: what a continuous function is</h2>
<p>Imagine you draw with a pencil on a sheet of paper and never lift it off the paper. The line is solid, with no holes and no jumps. That is a continuous function: its graph can be drawn in one stroke.</p>
<p>If you have to lift the pencil to jump to another place, the graph has a break. All three theorems in this topic say the same thing: a solid line has no holes, so it behaves predictably.</p>
<div class="box tip"><span class="t">In plain terms</span>Imagine walking up a solid ramp from the first floor to the third floor. You cannot reach the second floor without passing through it. A continuous function works the same way: to get from one value to another, it passes through every value in between.</div>

<h2><span class="k">2</span>The extreme value theorem: largest and smallest values</h2>
<div class="box def"><span class="t">Theorem</span>If \(f\) is continuous on a closed interval \([a,b]\), then there are points on it where the function takes its largest and its smallest value.</div>
<p>The key word here is "attains". It is not enough that the function is bounded. The theorem promises that the extreme values are actually reached at some points of the interval.</p>
<p>Why are both conditions needed? Let us try to break the theorem.</p>
<ul>
<li><b>An open interval.</b> Take \(f(x)=x\) on the interval \((0,1)\), where the endpoints are not included. The values approach 1, but no \(x\) in the interval gives \(f(x)=1\). There is no largest value.</li>
<li><b>A break.</b> Take \(f(x)=x\) on \([0,1)\) and set \(f(1)=0\). The function "jumps" at the point 1, and again there is no largest value.</li>
</ul>

<h2><span class="k">3</span>Example: finding the largest and smallest values</h2>
<div class="box ex"><span class="t">Step-by-step example: \(f(x)=x^2-4x+5\) on \([0,3]\)</span>
<ol>
<li>Complete the square: \(f(x)=(x-2)^2+1\). This makes the lowest point visible at once.</li>
<li>A square is never negative, and it equals 0 at \(x=2\). The point \(x=2\) lies inside the interval, so \(f(2)=1\), a candidate for the minimum.</li>
<li>Check the endpoints too, because an extreme value can sit at an endpoint. \(f(0)=5\), \(f(3)=2\).</li>
<li>Compare the three values: 1, 5 and 2.</li>
</ol>
<p>Answer: the smallest value is \(1\) at \(x=2\), the largest value is \(5\) at \(x=0\).</p></div>

<h2><span class="k">4</span>The intermediate value theorem</h2>
<div class="box def"><span class="t">Theorem</span>If \(f\) is continuous on \([a,b]\) and the number \(k\) lies between \(f(a)\) and \(f(b)\), then there is a point \(c\) in the interval \([a,b]\) at which \(f(c)=k\).</div>
<p>Put simply: if a function starts at one level and ends at another, it must pass through every level in between on the way. It has nowhere to go, because the line is solid.</p>

<h2><span class="k">5</span>Bolzano's theorem: how to prove a root exists</h2>
<p>This is a special case of the previous theorem, with \(k=0\). If \(f\) is continuous on \([a,b]\) and \(f(a)\) and \(f(b)\) have opposite signs, then there is a root inside the interval, that is, a point where \(f=0\).</p>
<p>The expression \(f(a)\cdot f(b)\lt0\) says exactly this: the product is negative, so the signs are different.</p>
<div class="box tip"><span class="t">In plain terms</span>In the morning the temperature was below zero, and in the evening it was above zero. So at some moment it passed through zero. You did not see that moment, but you know for certain it happened.</div>
<p>The main use of this theorem is to prove that a root exists <b>without solving the equation</b>.</p>
<div class="box ex"><span class="t">Step-by-step example: prove that \(f(x)=x^3-x-2\) has a root on \([1,2]\)</span>
<ol>
<li>Compute the value at the left endpoint: \(f(1)=1-1-2=-2\lt0\).</li>
<li>Compute the value at the right endpoint: \(f(2)=8-2-2=4>0\).</li>
<li>The signs are different. The function \(f\) is a polynomial, so it is continuous everywhere.</li>
<li>By Bolzano's theorem a root \(c\) exists inside \((1,2)\). We proved this without solving the cubic equation.</li>
</ol></div>

<h2><span class="k">6</span>The bisection method: how to find the root</h2>
<p>If we know a root exists, how do we find it? The simplest way is called bisection, or halving the interval.</p>
<div class="box tip"><span class="t">In plain terms</span>Imagine the game "guess a number from 1 to 100". You say 50. If the hidden number is bigger, you discard all numbers below 50. Then you name the middle of what remains. Each question halves the search.</div>
<p>The algorithm:</p>
<ol>
<li>Take an interval \([a,b]\) whose endpoints have opposite signs of \(f\).</li>
<li>Find the midpoint \(m=\frac{a+b}{2}\) and check the sign of \(f(m)\).</li>
<li>Keep the half whose endpoints still have opposite signs: \([a,m]\) or \([m,b]\).</li>
<li>Repeat until the interval is small enough.</li>
</ol>
<div class="box ex"><span class="t">Step-by-step example: continuing \(f(x)=x^3-x-2\) on \([1,2]\)</span>
<ol>
<li>First step. \(m=1.5\), \(f(1.5)=-0.125\lt0\). The sign is minus, so the root is to the right. New interval \([1.5,\ 2]\).</li>
<li>Second step. \(m=1.75\), \(f(1.75)\approx1.609>0\). New interval \([1.5,\ 1.75]\).</li>
<li>Third step. \(m=1.625\), \(f(1.625)\approx0.666>0\). New interval \([1.5,\ 1.625]\).</li>
<li>Fourth step. \(m=1.5625\), \(f(1.5625)\approx0.252>0\). New interval \([1.5,\ 1.5625]\).</li>
</ol>
<p>Result: after four steps the root is trapped in an interval of width 0.0625. Its approximate value is 1.5214.</p></div>

<h2><span class="k">7</span>Why the method always works</h2>
<p>At each step the interval becomes half as long. So its width after \(n\) steps is \(\frac{b-a}{2^n}\), and it tends to zero.</p>
<ul>
<li><b>The width decreases.</b> This is a geometric sequence with ratio \(\frac12\), and that ratio is less than 1.</li>
<li><b>The endpoints converge.</b> The left endpoints increase and are bounded, and the right endpoints decrease and are bounded. The gap between them tends to 0, so all endpoints approach one point.</li>
<li><b>That point is the root.</b> The function is continuous, so its value at the limit keeps the signs from both sides. The only value that fits both is zero.</li>
</ul>

<h2><span class="k">8</span>Where this is used in management</h2>
<ul>
<li><b>Break-even price.</b> Profit as a function of price is continuous. If one price gives a loss and another gives a profit, then between them there is a price at which profit equals zero.</li>
<li><b>Internal rate of return (IRR).</b> Net present value NPV as a function of the rate is continuous. If at a rate of 0% it is positive, and at 50% it is negative, then there is a rate at which NPV equals zero.</li>
<li><b>Equilibrium price.</b> If at one price there is a shortage of a product, and at another price there is a surplus, then with continuous demand there is a price at which demand equals supply.</li>
</ul>
<div class="box ex"><span class="t">Step-by-step example: break-even price</span>
<p>Task: monthly profit in thousands of dollars at subscription price \(p\) is \(\pi(p)=(p-8)(12-0.2p)-45\). Show that a break-even price exists on \([10,30]\) and find it.</p>
<ol>
<li>The function \(\pi\) is a polynomial, so it is continuous on \([10,30]\).</li>
<li>Compute the endpoints. \(\pi(10)=2\cdot10-45=-25\lt0\): this is a loss. \(\pi(30)=22\cdot6-45=87>0\): this is a profit.</li>
<li>The signs differ, so by the intermediate value theorem there is a point \(p^*\) between 10 and 30 where \(\pi(p^*)=0\).</li>
<li>To find it, solve \(-0.2p^2+13.6p-141=0\). We get \(p^*\approx12.77\) $. The second root, about 55.23, lies outside the interval, so it does not qualify.</li>
</ol>
<p>Answer: the break-even price is about 12.77 $.</p></div>

<div class="box def"><span class="t">If you remember only one thing</span>A continuous function on an interval has no holes and no jumps. So it has a largest and a smallest value, and it passes through all values in between. If the signs at the endpoints differ, a root certainly exists, and you can find it by halving the interval.</div>
`
},'en');
