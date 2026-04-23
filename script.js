// 1

let num = 0

while (num < 10){
    num++
    console.log("1.", num)
}

// 2

for (let i = 1; i <= 20; i++) {
    if (i % 2 !== 0) {
        continue
    }
    console.log("2.", i)
}

// 3

for(let i = 1; i <= 10; i++){
    const result = 7 * i
    console.log(`3. 7 * ${i} = ${result}`)
}

// 4

const n = 14

for (let i = 1; i <= n; i++){
    if(i >= n){
        break
    }
    console.log("4", i)
}

// 5

for (let i = 1; i <= 20; i++){
    if(i % 3 === 0){
        continue
    }
    console.log("5.", i)
}