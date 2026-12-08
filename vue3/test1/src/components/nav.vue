<template>
	<div :id="div_id">
		<p @click="change(index)" :class="nav_id" v-for="(item,index) of navlist" :key="index">{{item}}</p>
	</div>
	<div v-if="thishref === 0"><Article1 /></div>
	<div v-if="thishref === 1"><Article2 /></div>
</template>

<script>
	import Article1 from './article.vue'
	import Article2 from './article2.vue'
	export default{
		data(){
			return{
				navlist:['首页','1','2'],
				div_id:'div1',
				nav_id:'nav1',
				thishref:0,
			}
		},
		components:{
			Article1,
			Article2,
		},
		methods:{
			change(index){
					this.thishref=index;
				},
			}
		}
</script>

<style>
	#div1{font-size:25px;border:solid 1px #000;}
	#nav1{margin:10px;color:blue;display:inline;}
</style>