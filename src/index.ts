function sum_to_n_a(n: number): number {
    if (n <= 0) return 0;
    if (n === 1) return 1;

    return n + sum_to_n_a(n - 1);
}

function sum_to_n_b(n: number): number {
    let sum: number = 0
    for(let i: number = 0; i <= n; i++){
        sum+=i
    }
    return sum
}

function sum_to_n_c(n: number): number {
    return (n + 1)*n/2
}

let a = sum_to_n_a(5)
let b = sum_to_n_b(5)
let c = sum_to_n_c(5)
console.log(a,b,c)