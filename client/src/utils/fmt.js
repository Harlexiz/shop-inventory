export default function fmt(n){
    return `${Number(n).toLocaleString("en-US", { minimumFractionDigits: 2 })}`;
}