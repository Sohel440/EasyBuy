export class apiFunctionality{
    constructor(query , queryStr){
        this.query = query,
        this.queryStr = queryStr
    }

    search(){
        const keyword = this.queryStr.keyword
          ? {
              name: {
                $regex: this.queryStr.keyword,
                $options: "i",
              },
            }
          : {};
    // console.log(keyword);
    
    this.query = this.query.find({...keyword});
    return this;
    }

    filter(){
        const queryCopy = {...this.queryStr};
        console.log(queryCopy)
        const rmv = ["keyword","page","limit"];
        rmv.forEach(key=>delete queryCopy[key]);
        console.log(queryCopy);
        this.query = this.query.find(queryCopy)
        return this
    }
    pagination(resultPerPage){
        const currPage = Number(this.queryStr.page)|| 1;
        const skip = resultPerPage * (currPage-1);
        this.query = this.query.limit(resultPerPage).skip(skip);
        return this;
    }
} 
