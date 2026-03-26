/* jshint esversion: 6 */

document.addEventListener('DOMContentLoaded', function() {
    const body = document.body;

    const cont1 = document.createElement('div');
    cont1.className = 'container';

    const b1_left = document.createElement('div');
    b1_left.className = 'block_first left';
    b1_left.innerText = 'Left Block 1';

    const b1_right = document.createElement('div');
    b1_right.className = 'block_first right';
    b1_right.innerText = 'Right Block 1';

    cont1.appendChild(b1_left);
    cont1.appendChild(b1_right);
    body.appendChild(cont1);

    const cont2 = document.createElement('div');
    cont2.className = 'container';

    const b2_left = document.createElement('div');
    b2_left.className = 'block_second left';
    b2_left.innerText = 'Left Block 1';

    const b2_r1 = document.createElement('div');
    b2_r1.className = 'block_second right';
    b2_r1.innerText = 'Right Block 1';

    const b2_r2 = document.createElement('div');
    b2_r2.className = 'block_second right';
    b2_r2.innerText = 'Right Block 2';

    const b2_r3 = document.createElement('div');
    b2_r3.className = 'block_second right';
    b2_r3.innerText = 'Right Block 3';

    cont2.append(b2_left, b2_r1, b2_r2, b2_r3);
    body.appendChild(cont2);

    const cont3 = document.createElement('div');
    cont3.className = 'container';

    const b3_l1 = document.createElement('div');
    b3_l1.className = 'block_third left';
    b3_l1.innerText = 'Left Block 1';

    const b3_l2 = document.createElement('div');
    b3_l2.className = 'block_third left';
    b3_l2.innerText = 'Left Block 2';

    const b3_r1 = document.createElement('div');
    b3_r1.className = 'block_third right';
    b3_r1.innerText = 'Right Block 1';

    const b3_r2 = document.createElement('div');
    b3_r2.className = 'block_third right';
    b3_r2.innerText = 'Right Block 2';

    cont3.append(b3_l1, b3_l2, b3_r1, b3_r2);
    body.appendChild(cont3);

    const contDouble = document.createElement('div');
    contDouble.className = 'container_double';

    const big1 = document.createElement('div');
    big1.className = 'block_big_first left';
    big1.innerText = 'Big Left Block 1';

    const smallR1 = document.createElement('div');
    smallR1.className = 'block_fourth right';
    smallR1.innerText = 'Right Block 1';

    const smallR2 = document.createElement('div');
    smallR2.className = 'block_fourth right';
    smallR2.innerText = 'Right Block 2';

    contDouble.append(big1, smallR1, smallR2);
    body.appendChild(contDouble);
});