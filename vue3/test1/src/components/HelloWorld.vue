<script>
	export default{
		data(){
			return{
				list1:["a","w","e","a"],
				count1:0,
				count2:0,
			}
		},
		methods:{
			add1(){
				this.count1++;
				this.isid1=true;
			},
			add2(){
				this.count2++;
				this.isid2=true;
			},
			getmsg(e){
				console.log(e);
			},
			addarr(){
				this.list1.push("sakura");
			},
		},
		computed:{
			all(){
				return this.count1+this.count2;
			},
			isid1(){
				return this.isld1?'id1':'id2',
			}
		}
	}
</script>


<template>
<button :class="isid1" @click="add1">克莱门莎不如火陈</button>
<button :class="{'id1':isid1,'id2':isid2}" @click="add2">丰川祥子不如贝洛内</button>
<p>认同程度1：{{count1}}</p>
<p>认同程度2：{{count2}}</p>
<p @click="addarr" v-for="(item,index) of list1" :key="index">{{item}}</p>
</template>



<style>
	.id1{font-size:40px;font-family: songti;color:red;}
	.id2{font-size:40px;font-family: songti;color:blue;}
</style>