registerTopic({
subject:'hm', id:'l15', num:15, module:4,
title:{ru:'Теоремы Вейерштрасса и о промежуточном значении. Метод деления пополам', en:'Extreme value and intermediate value theorems. The bisection method'},
summary:{ru:'Непрерывная функция на отрезке достигает наибольшего и наименьшего значений и не «перепрыгивает» значения. Теорема Больцано о корне, метод деления пополам и применение теорем в менеджменте.',
         en:'A continuous function on a closed interval attains its maximum and minimum and cannot skip values. Bolzano\'s root theorem, the bisection method and applications of the theorems in management.'},
sources:['Higher_Mathematics_15.pdf'],
body:{
ru:String.raw`
<h2><span class="k">1</span>Теорема Вейерштрасса (об экстремальных значениях)</h2>
<div class="box def"><span class="t">Теорема</span>Если \(f\) непрерывна на замкнутом ограниченном отрезке \([a,b]\), то \(f\) <b>достигает</b> на \([a,b]\) и своего наибольшего, и своего наименьшего значения.</div>
<div class="box tip"><span class="t">Главное слово — «достигает»</span>Мало сказать, что \(f\) ограничена и у неё есть супремум и инфимум (лекция 9). Теорема гарантирует, что эти крайние значения <b>действительно принимаются</b> в каких-то точках отрезка.</div>

<h2><span class="k">2</span>Почему нужны оба условия</h2>
<ul>
<li><b>Убираем «замкнутый».</b> \(f(x)=x\) на \((0,1)\): \(\sup f=1\), но ни при каком \(x\in(0,1)\) не получается \(f(x)=1\) — максимум не достигается. Это тот же пример из лекции 9: всё ломает именно открытость интервала.</li>
<li><b>Убираем «непрерывная».</b> \(f(x)=x\) на \([0,1)\), а \(f(1)=0\). Отрезок замкнут, но в точке 1 разрыв. Значения подходят к 1, но \(\sup f=1\) по-прежнему не достигается — искусственный скачок ломает теорему даже на отрезке.</li>
</ul>

<h2><span class="k">3</span>Пример: где искать наибольшее и наименьшее</h2>
<div class="box ex"><span class="t">Найдём max и min \(f(x)=x^2-4x+5\) на \([0,3]\)</span>
Выделим полный квадрат: \(f(x)=(x-2)^2+1\). Квадрат не меньше 0 и равен 0 при \(x=2\) — это внутри отрезка, значит \(f(2)=1\).<br>
Проверим концы: \(f(0)=5\), \(f(3)=2\).<br>
<b>Минимум \(=1\)</b> при \(x=2\) (внутренняя точка). <b>Максимум \(=5\)</b> при \(x=0\) (конец отрезка).</div>
<div class="box warn"><span class="t">Вывод</span>Экстремумы прячутся и во внутренних точках, и на концах. Теорема гарантирует, что они существуют, а проверить оба места — наша задача.</div>

<h2><span class="k">4</span>Теорема о промежуточном значении</h2>
<div class="box def"><span class="t">Теорема</span>Если \(f\) непрерывна на \([a,b]\) и \(k\) — любое число между \(f(a)\) и \(f(b)\), то найдётся \(c\in[a,b]\) такое, что \(f(c)=k\).</div>
<p>Интуиция: непрерывная функция не может «перепрыгнуть» значение. Чтобы пройти от \(f(a)\) до \(f(b)\), она обязана пройти через все значения между ними — именно потому, что у неё нет разрывов (лекция 14).</p>

<h2><span class="k">5</span>Частный случай: теорема Больцано о корне</h2>
<div class="box def"><span class="t">Теорема Больцано</span>Если \(f\) непрерывна на \([a,b]\) и \(f(a)\) и \(f(b)\) разных знаков (\(f(a)\cdot f(b)\lt0\)), то у \(f\) есть хотя бы один корень на \((a,b)\).</div>
<p>Это та же теорема о промежуточном значении при \(k=0\): ноль лежит между отрицательным и положительным значением. Самое частое применение — <b>доказать, что корень есть, не находя его</b>.</p>
<div class="box ex"><span class="t">Пример: \(f(x)=x^3-x-2\) имеет корень на \([1,2]\)</span>
\(f(1)=1-1-2=-2\lt0\), \(f(2)=8-2-2=4>0\).<br>
\(f\) — многочлен, значит непрерывна везде. Знаки на концах разные, поэтому корень \(c\in(1,2)\) существует. Мы доказали это, не решая кубическое уравнение.</div>

<h2><span class="k">6</span>Метод деления пополам (бисекция)</h2>
<p>Идея: начинаем там, где знаки разные, и раз за разом делим отрезок пополам, оставляя ту половину, где смена знака сохранилась.</p>
<ol>
<li>Берём \([a,b]\), где \(f(a)\) и \(f(b)\) разных знаков.</li>
<li>Считаем середину \(m=\frac{a+b}{2}\).</li>
<li>Смотрим знак \(f(m)\).</li>
<li>Заменяем \([a,b]\) на ту половину — \([a,m]\) или \([m,b]\), — на концах которой знаки по-прежнему разные.</li>
<li>Повторяем, пока отрезок не станет достаточно маленьким.</li>
</ol>
<div class="box ex"><span class="t">Продолжим \(f(x)=x^3-x-2\) на \([1,2]\)</span>
<div class="tw"><table><thead><tr><th>\([a,b]\)</th><th>\(m\)</th><th>\(f(m)\)</th><th>знак</th><th>новый отрезок</th></tr></thead><tbody>
<tr><td>\([1,\ 2]\)</td><td>1.5</td><td>\(-0.125\)</td><td>−</td><td>\([1.5,\ 2]\)</td></tr>
<tr><td>\([1.5,\ 2]\)</td><td>1.75</td><td>1.609</td><td>+</td><td>\([1.5,\ 1.75]\)</td></tr>
<tr><td>\([1.5,\ 1.75]\)</td><td>1.625</td><td>0.666</td><td>+</td><td>\([1.5,\ 1.625]\)</td></tr>
<tr><td>\([1.5,\ 1.625]\)</td><td>1.5625</td><td>0.252</td><td>+</td><td>\([1.5,\ 1.5625]\)</td></tr>
</tbody></table></div>
После 4 шагов корень (\(\approx1.5214\)) зажат в отрезке шириной 0.0625.</div>

<h2><span class="k">7</span>Почему метод гарантированно работает</h2>
<ul>
<li><b>Отрезок сжимается в геометрической прогрессии.</b> После \(n\) шагов ширина равна \(\frac{b-a}{2^n}\). Это геометрическая последовательность с \(|r|=\frac12\lt1\) (лекция 12), поэтому ширина \(\to0\).</li>
<li><b>Сходимость.</b> Левые концы образуют возрастающую ограниченную последовательность, правые — убывающую ограниченную. По теореме из лекции 12 (ограниченная + монотонная = сходящаяся) обе сходятся, а так как разрыв между ними \(\to0\), — к одной и той же точке.</li>
<li><b>Эта точка — корень.</b> По непрерывности (лекция 14) значение \(f\) в пределе наследует обе «сторонности» знака, а это возможно только при \(f=0\).</li>
</ul>

<h2><span class="k">8</span>Применение в менеджменте</h2>
<p><b>Теорема о промежуточном значении.</b> Если непрерывный показатель (KPI) на \([a,b]\) переходит от значения ниже цели к значению выше цели, он хотя бы раз точно попадает в цель.</p>
<ul>
<li><b>IRR и точка безубыточности:</b> NPV\((r)\) непрерывна; если NPV\((0\%)>0\), а NPV\((50\%)\lt0\), существует ставка IRR, при которой NPV \(=0\).</li>
<li><b>Цена равновесия:</b> если при цене \(P_1\) дефицит, а при \(P_2\) избыток, при непрерывном спросе найдётся цена равновесия.</li>
<li><b>«Подбор параметра» в Excel:</b> по сути это бисекция — подбор бюджета или допуска под точную целевую маржу.</li>
</ul>
<div class="box ex"><span class="t">Задача 1: цена безубыточности</span>
Месячная прибыль (тыс. $) при цене подписки \(p\): \(\pi(p)=(p-8)(12-0.2p)-45\). Покажите, что на \([10,30]\) есть цена безубыточности, и найдите её.
<ol>
<li>\(\pi\) — многочлен, значит непрерывна на \([10,30]\).</li>
<li>\(\pi(10)=2\cdot10-45=-25\lt0\) (убыток); \(\pi(30)=22\cdot6-45=87>0\) (прибыль).</li>
<li>По теореме о промежуточном значении есть \(p^*\in(10,30)\) с \(\pi(p^*)=0\).</li>
<li>Решаем \(-0.2p^2+13.6p-141=0\): \(p^*\approx12.77\) $ (второй корень \(\approx55.23>30\) не подходит).</li>
</ol></div>
<p><b>Теорема Вейерштрасса в оптимизации.</b> Непрерывная целевая функция на замкнутой ограниченной области гарантированно достигает глобального максимума и минимума. Поэтому ограничения по бюджету и мощностям делают оптимизацию возможной: бюджет \(0\le x\le B\), объём склада \([Q_{\min},Q_{\max}]\) для оптимальной партии заказа, веса портфеля \(\sum w_i=1,\ w_i\ge0\).</p>
<div class="box ex"><span class="t">Задача 2: оптимальный рекламный бюджет</span>
Бюджет \(x\in[0,10]\) (в 10 тыс. $), прибыль \(P(x)=-x^3+9x^2-15x+10\).
<ol>
<li>\(P\) непрерывна на замкнутом отрезке \([0,10]\) — глобальный максимум существует.</li>
<li>Критические точки (здесь используется производная, её разберут позже): \(P'(x)=-3x^2+18x-15=-3(x-1)(x-5)=0\Rightarrow x=1,\ x=5\).</li>
<li>Кандидаты: \(P(0)=10\), \(P(1)=3\), \(P(5)=35\), \(P(10)=-240\).</li>
<li>Решение: тратить \(x=5\), то есть 50 000 $, максимальная прибыль 350 000 $.</li>
</ol></div>
<div class="box tip"><span class="t">Не путать: EVT в статистике</span>В управлении рисками аббревиатурой EVT называют ещё и <b>статистическую теорию экстремальных значений</b>: она описывает «хвосты» распределений (законы GEV, Парето), чтобы оценить редкие катастрофы — VaR в банках, страхование, запас на «чёрную пятницу». Пример: если \(P(X>x)=\left(\frac{100}{x}\right)^2\) при \(x\ge100\) (тыс. $), то 99%-ный VaR находят из \(\left(\frac{100}{x}\right)^2=0.01\Rightarrow x=1000\) тыс. $ — нужен резерв 1 000 000 $.</div>

<h2><span class="k">∑</span>Коротко на экзамен</h2>
<ul>
<li><b>Вейерштрасс:</b> непрерывна на \([a,b]\) \(\Rightarrow\) max и min достигаются. Нужны оба условия: отрезок замкнут и функция непрерывна.</li>
<li>Экстремумы ищем во внутренних точках и на концах.</li>
<li><b>Промежуточное значение:</b> непрерывна на \([a,b]\), \(k\) между \(f(a)\) и \(f(b)\) \(\Rightarrow\exists c:\ f(c)=k\).</li>
<li><b>Больцано:</b> \(f(a)f(b)\lt0\Rightarrow\) есть корень на \((a,b)\).</li>
<li><b>Бисекция:</b> делим пополам, оставляем половину со сменой знака; ширина после \(n\) шагов \(\frac{b-a}{2^n}\).</li>
</ul>
`,
en:String.raw`
<h2><span class="k">1</span>The extreme value theorem</h2>
<div class="box def"><span class="t">Theorem</span>If \(f\) is continuous on a closed, bounded interval \([a,b]\), then \(f\) <b>attains</b> both a maximum and a minimum value on \([a,b]\).</div>
<div class="box tip"><span class="t">The key word is "attains"</span>It is not just that \(f\) is bounded, so a supremum and infimum exist (Lecture 9). The theorem guarantees that those extreme values are <b>actually reached</b> at some points of \([a,b]\).</div>

<h2><span class="k">2</span>Why both conditions are necessary</h2>
<ul>
<li><b>Drop "closed".</b> \(f(x)=x\) on \((0,1)\): \(\sup f=1\), but no \(x\in(0,1)\) gives \(f(x)=1\), so the maximum is never attained. This is the same example as in Lecture 9: openness is exactly what breaks the theorem.</li>
<li><b>Drop "continuous".</b> \(f(x)=x\) on \([0,1)\), but \(f(1)=0\). The domain is closed, but \(f\) is discontinuous at 1. Values approach 1, yet \(\sup f=1\) is still never attained: the artificial jump breaks the theorem even on a closed interval.</li>
</ul>

<h2><span class="k">3</span>Worked example: locating extreme values</h2>
<div class="box ex"><span class="t">Find the max and min of \(f(x)=x^2-4x+5\) on \([0,3]\)</span>
Complete the square: \(f(x)=(x-2)^2+1\). The square is at least 0 and equals 0 at \(x=2\), which is inside the interval, so \(f(2)=1\).<br>
Check the endpoints: \(f(0)=5\), \(f(3)=2\).<br>
<b>Minimum \(=1\)</b> at \(x=2\) (interior point). <b>Maximum \(=5\)</b> at \(x=0\) (endpoint).</div>
<div class="box warn"><span class="t">Lesson</span>Extremes can hide at interior points or at endpoints. The theorem guarantees they exist, but checking both is up to us.</div>

<h2><span class="k">4</span>The intermediate value theorem</h2>
<div class="box def"><span class="t">Theorem</span>If \(f\) is continuous on \([a,b]\) and \(k\) is any value between \(f(a)\) and \(f(b)\), then there exists \(c\in[a,b]\) such that \(f(c)=k\).</div>
<p>Intuition: a continuous function can't "skip" values. To travel from \(f(a)\) to \(f(b)\), it must pass through every value in between, precisely because it has no breaks (Lecture 14).</p>

<h2><span class="k">5</span>Special case: Bolzano's root theorem</h2>
<div class="box def"><span class="t">Bolzano's theorem</span>If \(f\) is continuous on \([a,b]\) and \(f(a)\), \(f(b)\) have opposite signs (\(f(a)\cdot f(b)\lt0\)), then \(f\) has at least one root in \((a,b)\).</div>
<p>This is just the intermediate value theorem with \(k=0\): zero lies between a negative and a positive value. Its most common use is <b>proving that a root exists without finding it</b>.</p>
<div class="box ex"><span class="t">Example: \(f(x)=x^3-x-2\) has a root in \([1,2]\)</span>
\(f(1)=1-1-2=-2\lt0\), \(f(2)=8-2-2=4>0\).<br>
\(f\) is a polynomial, so it is continuous everywhere. The signs at the endpoints differ, so a root \(c\in(1,2)\) exists. We proved it without solving the cubic.</div>

<h2><span class="k">6</span>The bisection method</h2>
<p>Idea: start where the signs differ, and repeatedly halve the interval, always keeping the half where the sign change survives.</p>
<ol>
<li>Start with \([a,b]\) where \(f(a)\) and \(f(b)\) have opposite signs.</li>
<li>Compute the midpoint \(m=\frac{a+b}{2}\).</li>
<li>Check the sign of \(f(m)\).</li>
<li>Replace \([a,b]\) with whichever half, \([a,m]\) or \([m,b]\), still brackets the sign change.</li>
<li>Repeat until the interval is as small as needed.</li>
</ol>
<div class="box ex"><span class="t">Continuing \(f(x)=x^3-x-2\) on \([1,2]\)</span>
<div class="tw"><table><thead><tr><th>\([a,b]\)</th><th>\(m\)</th><th>\(f(m)\)</th><th>sign</th><th>new interval</th></tr></thead><tbody>
<tr><td>\([1,\ 2]\)</td><td>1.5</td><td>\(-0.125\)</td><td>−</td><td>\([1.5,\ 2]\)</td></tr>
<tr><td>\([1.5,\ 2]\)</td><td>1.75</td><td>1.609</td><td>+</td><td>\([1.5,\ 1.75]\)</td></tr>
<tr><td>\([1.5,\ 1.75]\)</td><td>1.625</td><td>0.666</td><td>+</td><td>\([1.5,\ 1.625]\)</td></tr>
<tr><td>\([1.5,\ 1.625]\)</td><td>1.5625</td><td>0.252</td><td>+</td><td>\([1.5,\ 1.5625]\)</td></tr>
</tbody></table></div>
After 4 steps the root (\(\approx1.5214\)) is trapped in an interval of width 0.0625.</div>

<h2><span class="k">7</span>Why it is guaranteed to work</h2>
<ul>
<li><b>The interval shrinks geometrically.</b> After \(n\) steps the width is \(\frac{b-a}{2^n}\). This is a geometric sequence with \(|r|=\frac12\lt1\) (Lecture 12), so the width \(\to0\).</li>
<li><b>Convergence.</b> The left endpoints form an increasing, bounded sequence; the right endpoints a decreasing, bounded one. By Lecture 12 (bounded + monotonic = convergent) both converge, and since the gap shrinks to 0, they converge to the same point.</li>
<li><b>That point is the root.</b> By continuity (Lecture 14), the value of \(f\) at the limit inherits the sign pattern from both sides, which only \(f=0\) can satisfy.</li>
</ul>

<h2><span class="k">8</span>Applications in management</h2>
<p><b>Intermediate value theorem.</b> If a continuous KPI moves from below a target to above it over \([a,b]\), it must hit the exact target at least once.</p>
<ul>
<li><b>IRR and break-even:</b> NPV\((r)\) is continuous; NPV\((0\%)>0\) and NPV\((50\%)\lt0\) guarantee a rate IRR where NPV \(=0\).</li>
<li><b>Market-clearing price:</b> if price \(P_1\) causes a shortage and \(P_2\) a surplus, continuous demand guarantees an equilibrium price.</li>
<li><b>Excel "Goal Seek":</b> essentially bisection, tuning ad spend or tolerances to hit an exact margin target.</li>
</ul>
<div class="box ex"><span class="t">Problem 1: a break-even price</span>
Monthly profit (in $k) at subscription price \(p\): \(\pi(p)=(p-8)(12-0.2p)-45\). Show that a break-even price exists in \([10,30]\) and find it.
<ol>
<li>\(\pi\) is a polynomial, hence continuous on \([10,30]\).</li>
<li>\(\pi(10)=2\cdot10-45=-25\lt0\) (loss); \(\pi(30)=22\cdot6-45=87>0\) (profit).</li>
<li>By the intermediate value theorem there is \(p^*\in(10,30)\) with \(\pi(p^*)=0\).</li>
<li>Solve \(-0.2p^2+13.6p-141=0\): \(p^*\approx\$12.77\) (the other root \(\approx55.23>30\) is outside).</li>
</ol></div>
<p><b>The extreme value theorem in optimization.</b> A continuous objective function on a closed, bounded feasible region is guaranteed to attain a global maximum and minimum. That is why budget and capacity constraints make optimization possible: a budget \(0\le x\le B\), warehouse capacity \([Q_{\min},Q_{\max}]\) for the optimal order batch, portfolio weights \(\sum w_i=1,\ w_i\ge0\).</p>
<div class="box ex"><span class="t">Problem 2: optimal ad budget</span>
Budget \(x\in[0,10]\) (in $10k), net profit \(P(x)=-x^3+9x^2-15x+10\).
<ol>
<li>\(P\) is continuous on the closed interval \([0,10]\), so a global maximum exists.</li>
<li>Critical points (this step uses the derivative, covered later): \(P'(x)=-3x^2+18x-15=-3(x-1)(x-5)=0\Rightarrow x=1,\ x=5\).</li>
<li>Candidates: \(P(0)=10\), \(P(1)=3\), \(P(5)=35\), \(P(10)=-240\).</li>
<li>Decision: spend \(x=5\), i.e. $50,000, for a maximum profit of $350,000.</li>
</ol></div>
<div class="box tip"><span class="t">Don't confuse: EVT in statistics</span>In risk management EVT also stands for <b>statistical extreme value theory</b>: it models the tails of distributions (GEV, Pareto laws) to estimate rare catastrophes, such as VaR in banking, insurance pricing or Black Friday safety stock. Example: if \(P(X>x)=\left(\frac{100}{x}\right)^2\) for \(x\ge100\) ($k), the 99% VaR comes from \(\left(\frac{100}{x}\right)^2=0.01\Rightarrow x=1000\) $k, so a $1,000,000 reserve is needed.</div>

<h2><span class="k">∑</span>Exam summary</h2>
<ul>
<li><b>Extreme value theorem:</b> continuous on \([a,b]\) \(\Rightarrow\) max and min are attained. Both conditions matter: closed interval and continuity.</li>
<li>Look for extremes at interior points and at the endpoints.</li>
<li><b>Intermediate value theorem:</b> continuous on \([a,b]\), \(k\) between \(f(a)\) and \(f(b)\) \(\Rightarrow\exists c:\ f(c)=k\).</li>
<li><b>Bolzano:</b> \(f(a)f(b)\lt0\Rightarrow\) a root in \((a,b)\).</li>
<li><b>Bisection:</b> halve, keep the half with the sign change; width after \(n\) steps is \(\frac{b-a}{2^n}\).</li>
</ul>
`},
glossary:[
['Extreme value theorem','Теорема Вейерштрасса (об экстремальных значениях)',''],['Intermediate value theorem','Теорема о промежуточном значении',''],['Bolzano\'s theorem','Теорема Больцано (о корне)',''],['Bisection method','Метод деления пополам (бисекция)',''],['Attain a value','Достигать значения',''],['Global maximum / minimum','Наибольшее / наименьшее значение',''],['Closed bounded interval','Замкнутый ограниченный отрезок',''],['Interior point','Внутренняя точка',''],['Endpoint','Конец отрезка',''],['Root (zero) of a function','Корень (нуль) функции',''],['Sign change','Смена знака',''],['Midpoint','Середина отрезка',''],['Break-even price','Цена безубыточности',''],['Internal rate of return (IRR)','Внутренняя норма доходности',''],['Feasible region','Допустимая область',''],['Value-at-Risk (VaR)','Стоимость под риском','']
],
practice:[
{q:{ru:String.raw`Найди наибольшее и наименьшее значения \(f(x)=x^2-6x+10\) на \([0,5]\).`,en:String.raw`Find the maximum and minimum of \(f(x)=x^2-6x+10\) on \([0,5]\).`},a:{ru:String.raw`\(f=(x-3)^2+1\): минимум 1 при \(x=3\). Концы: \(f(0)=10\), \(f(5)=5\). Максимум 10 при \(x=0\).`,en:String.raw`\(f=(x-3)^2+1\): minimum 1 at \(x=3\). Endpoints: \(f(0)=10\), \(f(5)=5\). Maximum 10 at \(x=0\).`}},
{q:{ru:String.raw`Найди наибольшее и наименьшее значения \(f(x)=-x^2+4x\) на \([0,3]\).`,en:String.raw`Find the maximum and minimum of \(f(x)=-x^2+4x\) on \([0,3]\).`},a:{ru:String.raw`\(f=-(x-2)^2+4\): максимум 4 при \(x=2\). Концы: \(f(0)=0\), \(f(3)=3\). Минимум 0 при \(x=0\).`,en:String.raw`\(f=-(x-2)^2+4\): maximum 4 at \(x=2\). Endpoints: \(f(0)=0\), \(f(3)=3\). Minimum 0 at \(x=0\).`}},
{q:{ru:String.raw`Докажи, что уравнение \(x^3+x-1=0\) имеет корень на \([0,1]\).`,en:String.raw`Prove that \(x^3+x-1=0\) has a root in \([0,1]\).`},a:{ru:String.raw`\(f\) — многочлен, непрерывна. \(f(0)=-1\lt0\), \(f(1)=1>0\). По теореме Больцано корень есть на \((0,1)\).`,en:String.raw`\(f\) is a polynomial, hence continuous. \(f(0)=-1\lt0\), \(f(1)=1>0\). By Bolzano's theorem there is a root in \((0,1)\).`}},
{q:{ru:String.raw`Сделай 3 шага бисекции для \(f(x)=x^2-2\) на \([1,2]\). В каком отрезке окажется \(\sqrt2\)?`,en:String.raw`Do 3 bisection steps for \(f(x)=x^2-2\) on \([1,2]\). Which interval will contain \(\sqrt2\)?`},a:{ru:String.raw`\(f(1.5)=0.25>0\Rightarrow[1,1.5]\); \(f(1.25)=-0.4375\lt0\Rightarrow[1.25,1.5]\); \(f(1.375)\approx-0.109\lt0\Rightarrow[1.375,1.5]\). Действительно, \(\sqrt2\approx1.414\).`,en:String.raw`\(f(1.5)=0.25>0\Rightarrow[1,1.5]\); \(f(1.25)=-0.4375\lt0\Rightarrow[1.25,1.5]\); \(f(1.375)\approx-0.109\lt0\Rightarrow[1.375,1.5]\). Indeed \(\sqrt2\approx1.414\).`}},
{q:{ru:String.raw`Почему у \(f(x)=\frac1x\) на \((0,1]\) нет наибольшего значения? Противоречит ли это теореме Вейерштрасса?`,en:String.raw`Why does \(f(x)=\frac1x\) on \((0,1]\) have no maximum? Does this contradict the extreme value theorem?`},a:{ru:String.raw`При \(x\to0^+\) \(\frac1x\to+\infty\), функция не ограничена сверху. Противоречия нет: промежуток \((0,1]\) не замкнут, условие теоремы не выполнено.`,en:String.raw`As \(x\to0^+\), \(\frac1x\to+\infty\), so the function is unbounded above. No contradiction: \((0,1]\) is not closed, so the theorem's condition fails.`}},
{q:{ru:String.raw`Сколько шагов бисекции нужно, чтобы с отрезка \([1,2]\) получить отрезок шириной меньше 0.01?`,en:String.raw`How many bisection steps are needed to shrink \([1,2]\) to width less than 0.01?`},a:{ru:String.raw`Ширина \(\frac{1}{2^n}\lt0.01\iff2^n>100\). \(2^6=64\), \(2^7=128\), значит \(n=7\).`,en:String.raw`Width \(\frac{1}{2^n}\lt0.01\iff2^n>100\). \(2^6=64\), \(2^7=128\), so \(n=7\).`}},
{q:{ru:String.raw`Есть ли решение у уравнения \(\cos x=x\) на \([0,1]\)?`,en:String.raw`Does the equation \(\cos x=x\) have a solution in \([0,1]\)?`},a:{ru:String.raw`Пусть \(g(x)=\cos x-x\), она непрерывна. \(g(0)=1>0\), \(g(1)=\cos1-1\approx-0.46\lt0\). По теореме Больцано решение есть.`,en:String.raw`Let \(g(x)=\cos x-x\), which is continuous. \(g(0)=1>0\), \(g(1)=\cos1-1\approx-0.46\lt0\). By Bolzano's theorem a solution exists.`}},
{q:{ru:String.raw`\(f\) непрерывна на \([0,4]\), \(f(0)=1\), \(f(4)=9\). Обязана ли \(f\) принять значение 5? А значение 10?`,en:String.raw`\(f\) is continuous on \([0,4]\), \(f(0)=1\), \(f(4)=9\). Must \(f\) take the value 5? The value 10?`},a:{ru:String.raw`5 лежит между 1 и 9 — да, по теореме о промежуточном значении. 10 не лежит между ними — не обязана (может и принять, но теорема этого не гарантирует).`,en:String.raw`5 lies between 1 and 9, so yes, by the intermediate value theorem. 10 does not lie between them, so it need not (it may, but the theorem doesn't guarantee it).`}}
]
});
