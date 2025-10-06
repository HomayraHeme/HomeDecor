import Products from "../Pages/Products"

export const loadWished = () => {
    try {
        const data = localStorage.getItem('wishList')
        return data ? JSON.parse(data) : []
    }
    catch (err) {
        console.log(err)
        return []

    }

}

export const updatedList = product => {
    const wishList = loadWished()
    try {
        const isDuplicate = wishList.some(p => p.id === product.id)
        if (isDuplicate) return alert(' Already added')
        const updatedWishedList = [...wishList, product]
        localStorage.setItem('wishList', JSON.stringify(updatedWishedList))
    }
    catch (err) {
        console.log(
            err
        );

    }

}

export const removeFromWishedList = id => {
    const wishList = loadWished()
    try {
        const updatedWishedList = wishList.filter(p => p.id !== id)
        localStorage.setItem('wishList', JSON.stringify(updatedWishedList))

    }
    catch (err) {
        console.log(
            err
        );

    }

}