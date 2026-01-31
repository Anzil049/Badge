let refreshTokens=[];

function addToken(token){
    refreshTokens.push(token);
}

function removeToken(token){
    refreshTokens=refreshTokens.filter(x => x!==token );
}

function exists(token){
    return refreshTokens.includes(token);
}


module.exports={addToken,removeToken,exists}