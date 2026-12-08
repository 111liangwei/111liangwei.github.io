<template>
	<div :id=header_id>{{msg}}</div>
</template>

<script>
	export default{
		data(){
			return{
				msg:'header',
				header_id:'la',
			}
		}
	}
</script>

<style>
	#la{font-size:90px;border:solid 1px #000;text-align:center;}
</style>