/* 程序名称：prj_13_4_worker.js   
 * 程序功能：这个线程用来计算最小公倍数和最大公约数 
 */
onmessage = function(event) {
	var first = eval(event.data.first); //取第一个数*/
	var second = eval(event.data.second); //取第二个数*/
	calculate(first, second); //调用函数计算
};
/* 
 * 计算最小公倍数和最大公约数 
 */
function calculate(first, second) {
	//执行计算工作 
	/*var t1=(new Date()).getTime();*/
	var common_divisor = divisor(first, second); //调用函数计算最大公约数
	var common_multiple = multiple(first, second); //调用函数计算最小公倍数
	/*var t2=(new Date()).getTime();*/
	postMessage("<h2>线程工作完成!</h2><br>" + "两个数分别是：" + first + "," + second + "<br>" +
		"最大公约数是 " + common_divisor +
		"<br>最小公倍数是 " + common_multiple);
}

/** 
 * 计算最大公约数 
 * 参数1： number 
 * 参数2： number 
 * 返回值 
 */
function divisor(a, b) {
	if(a % b == 0) {
		return b;
	} else {
		return divisor(b, a % b);
	}
}

/** 
 * 计算最小公倍数
 * 参数1 number 
 * 参数2 number 
 * 返回值 
 */
function multiple(a, b) {
	var multiple = 0;
	multiple = a * b / divisor(a, b);
	return multiple;
}